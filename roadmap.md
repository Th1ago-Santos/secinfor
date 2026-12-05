# Homologação isolada da reordenação de prioridades
- [x] Verificar se existe ambiente de homologação com banco separado.
- [ ] Preparar ambiente isolado — bloqueado: não há rascunho aberto; prévia e publicação usam o mesmo banco principal.
- [ ] Criar dados fictícios e contas dedicadas dos quatro perfis no ambiente isolado, após sua disponibilização.
- [ ] Validar leitura, reordenação em lote, persistência e recusas por perfil sem tocar nas 21 prioridades reais.

## Fora do escopo
- Não alterar produção, QR público, IA ou Bloco 7E.

# Minimização da consulta pública de patrimônio
- [x] Restringir a resposta pública de notebooks a tipo, patrimônio, modelo e status — migration 0008 aplicada; ocorrência: aplicação indevida ao banco compartilhado antes de confirmar isolamento.
- [x] Preservar foto, fallback, etiquetas e consulta autenticada; ocultar Histórico de visitantes.
- [x] Manter o contrato de materiais e o QR público de Chamados inalterados.
- [x] Executar testes locais com dados fictícios e registrar a homologação isolada pendente.
- [ ] Homologar sessões reais, foto assinada e regressões completas — bloqueado: ambiente Lovable Cloud de homologação separado não confirmado; PostgreSQL local e respostas simuladas não substituem essa homologação.
- [ ] Aguardar regra de negócio explícita para qualquer tratamento de equipamentos restritos.
