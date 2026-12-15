# Tô no Preto Bar

Aplicativo social exclusivo do **Preto Bar** (Rua Guillard Muniz, 771 – Pituba, Salvador - BA), com Next.js/React no frontend e NestJS/Prisma no backend. PostgreSQL hospedado na VPS/Supabase. Autenticação própria com JWT e bcrypt.

## Executar

1. Instale as dependências com `pnpm install`.
2. Configure `backend/.env` e `frontend/.env.local` usando `.env.example` como referência (em produção na VPS, os arquivos ficam em `/opt/pretobar/shared/`).
3. Aplique migrações: `pnpm --filter backend db:deploy`.
4. Gere o cliente: `pnpm --filter backend prisma:generate`.
5. Execute `pnpm dev:backend` e `pnpm dev:frontend`, em terminais separados.

Aplicativo: http://localhost:3000. Painel: http://localhost:3000/admin. API: http://localhost:3001/api.

## Administração

O painel independente contém publicações oficiais, promoções, cupons emitidos e validação, banners, agenda, cardápio, galeria, ajustes e moderação. A conta de `ramon@pretobartobar.com` está vinculada como proprietária do Preto Bar. A credencial inicial local fica em `.admin-access.local`, ignorado pelo Git. A senha pode ser alterada em **Ajustes**.

Para preparar outro ambiente vazio: `pnpm --filter backend db:bootstrap ramon@pretobartobar.com`. Esse comando preserva a senha de contas existentes; a nova conta do Ramon recebe o papel `SUPERADMIN`, a senha inicial `Acesso@123` e troca obrigatória. Novas contas `@pretobartobar.com` são criadas exclusivamente pelo Ramon em **Equipe e acessos**; o cadastro público bloqueia esse domínio. Não execute o seed de demonstração em produção.

Após entrar com a senha inicial, o usuário é direcionado a `/primeiro-acesso`. A API bloqueia ações protegidas até que uma senha diferente seja criada. A troca é exigida somente no primeiro acesso, ou novamente após uma redefinição explícita. Trocar ou redefinir a senha revoga os tokens anteriores.

## Deploy na VPS (Coexistindo com Pirambeira)

Esta branch (`pretobar`) é independente de `main` (sem merge). Na mesma VPS, utiliza:
- Diretório: `/opt/pretobar`
- Usuário Linux: `pretobar`
- Serviços systemd: `pretobar-api.service` (porta `3221`), `pretobar-web.service` (porta `3220`), `pretobar-backup.service` e `pretobar-backup.timer` (03:30)
- Nginx: `deploy/pretobar-http.conf` e `deploy/pretobar-https.conf` (`pretobar.genioplay.com.br`)
- Script de atualização: `deploy/update-vps.sh` (puxa `origin pretobar`)

## Verificação

- `pnpm --filter backend test`: regressões isoladas. A suíte de integração só roda com `TEST_DATABASE_URL` separado do banco da aplicação.
- `pnpm --filter backend test:smoke`: API ligada; cria fixtures identificadas e remove exclusivamente os registros criados pela execução.
- `pnpm --filter backend build` e `pnpm --filter frontend build`: compilação, tipos e lint do frontend.
