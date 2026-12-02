# Guia de Deploy na Vercel (Payload CMS + Neon Postgres + Vercel Blob)

Este projeto usa **Payload CMS v3** embutido no Next.js App Router com:
- **PostgreSQL (Neon)** via `@payloadcms/db-postgres` (persistente entre deploys, plano gratuito sem pausa por inatividade)
- **Vercel Blob** via `@payloadcms/storage-vercel-blob` com `clientUploads: true` (suporta uploads diretos > 4,5 MB pelo `/admin`)
- **Revalidação on-demand** (`revalidateTag` / `revalidatePath`) ao editar qualquer texto, imagem, vídeo ou PDF no `/admin`

---

## 1. Criar Banco e Storage na Vercel

No dashboard do projeto na Vercel:

1. **Banco de Dados (Neon Postgres)**:
   - Vá em **Storage → Browse Marketplace → Neon (Serverless Postgres)** e conecte ao projeto.
   - A variável `DATABASE_URL` será adicionada automaticamente.
2. **Armazenamento de Mídia (Vercel Blob)**:
   - Vá em **Storage → Create Database → Blob** e conecte ao projeto.
   - A variável `BLOB_READ_WRITE_TOKEN` será adicionada automaticamente.

---

## 2. Configurar Variáveis de Ambiente na Vercel

Em **Settings → Environment Variables**, adicione (veja também [.env.example](./.env.example)):

| Variável | Exemplo / Descrição |
| :--- | :--- |
| `PAYLOAD_SECRET` | Chave aleatória forte (ex.: `openssl rand -hex 32`) |
| `NEXT_PUBLIC_SITE_URL` | `https://sofiabotechia.vercel.app` |
| `ADMIN_EMAIL` | `sofiahernandes.dev@gmail.com` (Super Admin padrão) |
| `GOOGLE_CLIENT_ID` | Client ID OAuth 2.0 do Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | Client Secret OAuth 2.0 do Google Cloud Console |
| `GOOGLE_REDIRECT_URI` | `https://sofiabotechia.vercel.app/auth/google/callback` *(opcional — deriva automaticamente da origem se omitido)* |

> No Google Cloud Console, adicione em **Authorized redirect URIs**:
> - `https://sofiabotechia.vercel.app/auth/google/callback`
> - `http://localhost:3000/auth/google/callback` (para desenvolvimento local)

---

## 3. Popular Todo o CMS (Script Inicial de Seed)

Na sua máquina local, com a CLI da Vercel logada (`npx vercel link`):

```bash
# 1. Puxa DATABASE_URL, BLOB_READ_WRITE_TOKEN e demais env vars da Vercel
npx vercel env pull .env.local

# 2. Executa o seed inicial (cria o schema no Postgres, usuário super-admin,
#    faz upload de todas as imagens/vídeos/PDF para o Vercel Blob e popula
#    todos os projetos, galeria Finder e globals)
npm run seed
```

### Idempotência e Re-execução
- O comando `npm run seed` é **idempotente**: rodá-lo novamente não duplica mídias, projetos, fotos nem usuários.
- Para sobrescrever projetos/galeria existentes com os dados iniciais do código:
  ```bash
  npm run seed -- --force
  ```
- **Nota sobre capas dos projetos**: se você adicionar os arquivos `public/images/projects/{amazonia,margaret,lumiere,arkana,mana}-cover.png` antes de rodar o seed, eles serão enviados automaticamente. Caso contrário, o seed conclui normalmente com um aviso e você pode subir as capas depois em `/admin → Projects`.

---

## 4. Deploy e Gestão no `/admin`

1. Faça push para a branch conectada à Vercel (ou clique em **Redeploy** após rodar o seed).
2. Acesse `https://seu-dominio/admin`:
   - Clique em **Sign in with Google** com `sofiahernandes.dev@gmail.com` (**Super Admin**).
   - Em **System → Users**, você pode criar novos usuários com **email e senha** escolhendo a função:
     - **Super Admin**: gerencia usuários + todo o conteúdo do site.
     - **Admin**: gerencia todo o conteúdo do site (não pode criar/deletar outros usuários nem elevar a própria permissão).
3. Qualquer alteração em **Desktop & Navigation**, **About & Character**, **Resume (CV)**, **Contact & SEO**, **Projects**, **Finder Photos** ou **Media** revalida automaticamente as páginas, o `sitemap.xml`, o `manifest.webmanifest`, o `/llms.txt` e o `/llms-full.txt`.
