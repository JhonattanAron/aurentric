# Aurentric Platforms

Landing corporativa de Aurentric Platforms, migrada a **Next.js App Router** con React 19, TypeScript y Tailwind CSS v4. Se conservan el diseño y los componentes existentes.

## Plataformas

- **Invox AI**: [invoxai.aurentric.com](https://invoxai.aurentric.com/) — facturación electrónica, inventario y gestión operativa.
- **MicroSystem**: [microsystem.aurentric.com](https://microsystem.aurentric.com/) — fintech de microcréditos, scoring y cobranza.

## Desarrollo local

Requiere Node.js 20.9 o posterior.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configura las variables de `.env.local` antes de probar autenticación o envíos de contacto. Nunca publiques sus valores.

## Autenticación Google

Auth.js / NextAuth v5 está expuesto en `/api/auth/*`. Crea credenciales OAuth de Google y configura como URI de redirección autorizada:

```text
http://localhost:3000/api/auth/callback/google
https://TU_DOMINIO/api/auth/callback/google
```

Completa `AUTH_SECRET`, `AUTH_GOOGLE_ID` y `AUTH_GOOGLE_SECRET` en el entorno local y de producción. La landing permanece pública; la integración está disponible para las rutas que requieran sesión.

## Aurentric Accounts

Aurentric Accounts usa Auth.js con Google para el inicio de sesión central y expone OIDC como proveedor para las aplicaciones registradas. El flujo inicial usa Authorization Code + PKCE S256, códigos de un solo uso, sesiones guardadas en D1 y tokens de acceso de corta duración. La administración de aplicaciones está en `/admin/applications`; la cuenta y las autorizaciones revocables están en `/accounts`.

Antes de iniciar el servicio:

1. Aplica `migrations/` a la D1 local con `npx wrangler d1 migrations apply aurentric-accounts --local`.
2. Completa las variables de `.dev.vars.example` en `.dev.vars` (sin guardar secretos en Git): credenciales OAuth de Google, `AUTH_SECRET`, `AURENTRIC_ADMIN_IDS`, emisor OIDC y una clave privada RSA PKCS#8 con su `SSO_KEY_ID`.
3. Registra las aplicaciones y sus URI de retorno desde la consola. Los clientes públicos usan PKCE y no reciben secreto.
4. Ejecuta `npm run preview` para validar el Worker localmente.

La configuración de Wrangler apunta al Worker existente `aurentric` y a la D1 `aurentric-accounts`. Verifica que el `database_id` del archivo coincida con la D1 correcta de tu cuenta antes de aplicar migraciones remotas. El dominio y las rutas existentes se administran en Cloudflare; no se ha desplegado esta versión desde este workspace.

## API de contacto

`POST /api/contact` valida los campos y envía la solicitud mediante Resend a `cachagoaron@gmail.com`. Configura `RESEND_API_KEY` y `RESEND_FROM_EMAIL` como variables privadas del servidor. El correo del remitente debe estar autorizado en Resend; las respuestas al mensaje se dirigen al correo que escribió el visitante. La ruta limita el tamaño del cuerpo, ignora bots básicos con un honeypot y aplica límites atómicos en D1: 5 envíos por IP/hora, 2 por correo/día, 10 globales/hora y 30 globales/día. Los identificadores de IP y correo se guardan como HMAC, no en texto plano. Aplica también `migrations/0004_contact_rate_limits.sql` en cada entorno antes de habilitar la ruta.

## Comandos

```bash
npm run dev       # desarrollo
npm run typecheck # comprobación de TypeScript
npm run lint      # lint
npm run build     # compilación de producción
npm start         # servidor de producción
```

## Plataforma y limitaciones

La aplicación usa Next.js App Router y OpenNext para Cloudflare Workers; no genera una carpeta estática `dist/`. OpenNext advierte que Windows tiene compatibilidad limitada y recomienda WSL o CI Linux para builds confiables. El emisor OIDC se implementa con `@jmondi/oauth2-server`; su versión 5 es reciente, por lo que debe pasar pruebas de conformidad y una integración de prueba con cada cliente antes de producción. La configuración actual no habilita refresh tokens.
