import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...corsHeaders, "Content-Type": "application/json" },
});

interface HardwareSpec {
  modelo: string;
  processador: string;
  geracao_processador: number;
  velocidade_ghz: number;
  ram_gb: number;
  armazenamento: string;
  classificacao: "Básico" | "Intermediário" | "Avançado";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Método não permitido." }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !anonKey || !serviceRoleKey) return json({ error: "Serviço indisponível." }, 500);

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Autenticação obrigatória." }, 401);

    const anonClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user }, error: authError } = await anonClient.auth.getUser();
    if (authError || !user) return json({ error: "Autenticação obrigatória." }, 401);

    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const { data: authorizedRoles, error: roleError } = await adminClient
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .in("role", ["admin", "operador"])
      .limit(1);

    if (roleError) return json({ error: "Não foi possível validar a permissão." }, 500);
    if (!authorizedRoles || authorizedRoles.length === 0) {
      return json({ error: "Acesso restrito a administradores e operadores." }, 403);
    }

    const lovableApiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!lovableApiKey) return json({ error: "Serviço de análise indisponível." }, 500);

    // Authorization is complete before reading equipment data or calling the AI gateway.
    const { data: notebooks, error } = await adminClient.from("notebooks").select("modelo");
    if (error) return json({ error: "Não foi possível consultar os equipamentos." }, 500);
    if (!notebooks || notebooks.length === 0) return json({ specs: [], averages: null });

    const modelCounts: Record<string, number> = {};
    notebooks.forEach((notebook: { modelo: string }) => {
      modelCounts[notebook.modelo] = (modelCounts[notebook.modelo] || 0) + 1;
    });
    const uniqueModels = Object.keys(modelCounts);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: "You are a hardware specialist. Given a list of notebook/laptop model names, estimate the typical hardware specifications for each. Return ONLY the tool call with the data. Be realistic with estimates based on the model name. If you can't identify a model, make reasonable assumptions based on the brand and any model numbers present.",
          },
          {
            role: "user",
            content: `Estimate hardware specs for these notebook models: ${JSON.stringify(uniqueModels)}`,
          },
        ],
        tools: [{
          type: "function",
          function: {
            name: "return_specs",
            description: "Return estimated hardware specifications for each notebook model",
            parameters: {
              type: "object",
              properties: {
                models: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      modelo: { type: "string", description: "The original model name" },
                      processador: { type: "string", description: "Estimated processor" },
                      geracao_processador: { type: "number", description: "Processor generation number" },
                      velocidade_ghz: { type: "number", description: "Base clock speed in GHz" },
                      ram_gb: { type: "number", description: "Typical RAM in GB" },
                      armazenamento: { type: "string", description: "Typical storage" },
                      classificacao: { type: "string", enum: ["Básico", "Intermediário", "Avançado"] },
                    },
                    required: ["modelo", "processador", "geracao_processador", "velocidade_ghz", "ram_gb", "armazenamento", "classificacao"],
                    additionalProperties: false,
                  },
                },
                required: ["models"],
                additionalProperties: false,
              },
            },
          },
        }],
        tool_choice: { type: "function", function: { name: "return_specs" } },
      }),
    });

    if (response.status === 429) return json({ error: "Limite de requisições atingido. Tente novamente em alguns minutos." }, 429);
    if (response.status === 402) return json({ error: "Créditos insuficientes." }, 402);
    if (!response.ok) return json({ error: "Não foi possível concluir a análise." }, 502);

    const aiData = await response.json();
    const toolCall = aiData.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) return json({ error: "Resposta de análise inválida." }, 502);

    const parsed = JSON.parse(toolCall.function.arguments);
    const specs = Array.isArray(parsed.models) ? parsed.models : [];
    let totalRam = 0, totalSpeed = 0, totalGen = 0, totalCount = 0;
    const tierCounts: Record<string, number> = { "Básico": 0, "Intermediário": 0, "Avançado": 0 };

    specs.forEach((spec: HardwareSpec) => {
      const count = modelCounts[spec.modelo] || 1;
      totalRam += Number(spec.ram_gb) * count;
      totalSpeed += Number(spec.velocidade_ghz) * count;
      totalGen += Number(spec.geracao_processador) * count;
      totalCount += count;
      if (tierCounts[spec.classificacao] !== undefined) tierCounts[spec.classificacao] += count;
    });

    const averages = totalCount > 0 ? {
      ram_media: Math.round((totalRam / totalCount) * 10) / 10,
      velocidade_media: Math.round((totalSpeed / totalCount) * 100) / 100,
      geracao_media: Math.round((totalGen / totalCount) * 10) / 10,
      total_notebooks: totalCount,
      por_classificacao: tierCounts,
    } : null;

    return json({
      specs: specs.map((spec: HardwareSpec) => ({ ...spec, quantidade: modelCounts[spec.modelo] || 1 })),
      averages,
    });
  } catch (_error) {
    return json({ error: "Não foi possível concluir a análise." }, 500);
  }
});
