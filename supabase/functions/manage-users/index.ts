import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...corsHeaders, "Content-Type": "application/json" },
});

const allowedRoles = new Set(["admin", "operador", "chefe_secao", "visualizador"]);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Método não permitido." }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    if (!supabaseUrl || !serviceRoleKey || !anonKey) return json({ error: "Serviço indisponível." }, 500);

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Autenticação obrigatória." }, 401);

    const anonClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user: caller }, error: authError } = await anonClient.auth.getUser();
    if (authError || !caller) return json({ error: "Autenticação obrigatória." }, 401);

    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const { data: adminRoles, error: roleError } = await adminClient
      .from("user_roles")
      .select("role")
      .eq("user_id", caller.id)
      .eq("role", "admin")
      .limit(1);

    if (roleError) return json({ error: "Não foi possível validar a permissão." }, 500);
    if (!adminRoles || adminRoles.length === 0) {
      return json({ error: "Acesso restrito a administradores." }, 403);
    }

    const action = new URL(req.url).searchParams.get("action");

    if (action === "list") {
      const [usersResult, rolesResult, profilesResult] = await Promise.all([
        adminClient.auth.admin.listUsers(),
        adminClient.from("user_roles").select("*"),
        adminClient.from("profiles").select("*"),
      ]);
      if (usersResult.error || rolesResult.error || profilesResult.error) {
        return json({ error: "Não foi possível carregar os usuários." }, 500);
      }

      const roles = rolesResult.data || [];
      const profiles = profilesResult.data || [];
      const merged = usersResult.data.users.map((user) => {
        const userRole = roles.find((role) => role.user_id === user.id);
        const profile = profiles.find((item) => item.user_id === user.id);
        return {
          id: user.id,
          email: user.email,
          display_name: profile?.display_name || user.email,
          role: userRole?.role || "visualizador",
          role_id: userRole?.id || null,
          section_id: profile?.section_id || null,
          section_name: profile?.section_name || null,
          created_at: user.created_at,
          last_sign_in_at: user.last_sign_in_at,
          banned: Boolean(user.banned_until),
        };
      });
      return json(merged);
    }

    if (action === "create") {
      const body = await req.json();
      const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      const password = typeof body.password === "string" ? body.password : "";
      const role = typeof body.role === "string" ? body.role : "visualizador";
      const displayName = typeof body.display_name === "string" ? body.display_name.trim() : "";
      const sectionId = body.section_id || null;
      const sectionName = body.section_name || null;

      if (!email || !email.includes("@") || password.length < 8) {
        return json({ error: "Informe um e-mail válido e uma senha com pelo menos 8 caracteres." }, 400);
      }
      if (!allowedRoles.has(role)) return json({ error: "Perfil inválido." }, 400);
      if (role === "chefe_secao" && (!sectionId || !sectionName)) {
        return json({ error: "Chefe de Seção precisa ter uma seção vinculada." }, 400);
      }

      const { data: newUser, error: createError } = await adminClient.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { display_name: displayName || email },
      });
      if (createError || !newUser.user) return json({ error: "Não foi possível criar o usuário." }, 400);

      const { error: accessError } = await adminClient.rpc("admin_set_user_access", {
        p_target_user_id: newUser.user.id,
        p_role: role,
        p_section_id: sectionId,
        p_section_name: sectionName,
      });
      if (accessError) {
        await adminClient.auth.admin.deleteUser(newUser.user.id);
        return json({ error: "Não foi possível configurar o acesso do usuário." }, 400);
      }

      return json({ success: true, user: { id: newUser.user.id, email: newUser.user.email } });
    }

    if (action === "update_role") {
      const body = await req.json();
      const userId = body.user_id;
      const role = body.role;
      if (!userId || !allowedRoles.has(role)) return json({ error: "Usuário e perfil válidos são obrigatórios." }, 400);
      if (userId === caller.id && role !== "admin") {
        return json({ error: "Não é possível remover seu próprio acesso de administrador." }, 400);
      }
      if (role === "chefe_secao" && (!body.section_id || !body.section_name)) {
        return json({ error: "Chefe de Seção precisa ter uma seção vinculada." }, 400);
      }

      const { error } = await adminClient.rpc("admin_set_user_access", {
        p_target_user_id: userId,
        p_role: role,
        p_section_id: body.section_id || null,
        p_section_name: body.section_name || null,
      });
      if (error) return json({ error: "Não foi possível atualizar o acesso do usuário." }, 400);
      return json({ success: true });
    }

    if (action === "delete") {
      const { user_id: userId } = await req.json();
      if (!userId) return json({ error: "Usuário é obrigatório." }, 400);
      if (userId === caller.id) return json({ error: "Não é possível excluir a si mesmo." }, 400);

      // Auth deletion cascades to profile and roles, avoiding a partially deleted account.
      const { error } = await adminClient.auth.admin.deleteUser(userId);
      if (error) return json({ error: "Não foi possível excluir o usuário." }, 400);
      return json({ success: true });
    }

    if (action === "reset_password") {
      const { user_id: userId, new_password: newPassword } = await req.json();
      if (!userId || typeof newPassword !== "string" || newPassword.length < 8) {
        return json({ error: "Usuário e senha com pelo menos 8 caracteres são obrigatórios." }, 400);
      }
      const { error } = await adminClient.auth.admin.updateUserById(userId, { password: newPassword });
      if (error) return json({ error: "Não foi possível redefinir a senha." }, 400);
      return json({ success: true });
    }

    if (action === "toggle_ban") {
      const { user_id: userId, ban } = await req.json();
      if (!userId || typeof ban !== "boolean") return json({ error: "Dados inválidos." }, 400);
      if (userId === caller.id) return json({ error: "Não é possível desativar a si mesmo." }, 400);

      const { error } = await adminClient.auth.admin.updateUserById(userId, {
        ban_duration: ban ? "876000h" : "none",
      });
      if (error) return json({ error: "Não foi possível alterar o estado do usuário." }, 400);
      return json({ success: true });
    }

    return json({ error: "Ação inválida." }, 400);
  } catch (_error) {
    return json({ error: "Não foi possível concluir a operação." }, 500);
  }
});
