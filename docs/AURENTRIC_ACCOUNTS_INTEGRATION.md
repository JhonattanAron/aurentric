# Integración de aplicaciones con Aurentric Accounts

Guía para el agente que conectará una aplicación como cliente OIDC de Aurentric Accounts.

## Resumen

- **Emisor OIDC:** `https://aurentric.com`
- **Discovery:** `https://aurentric.com/.well-known/openid-configuration`
- **Flujo:** Authorization Code con PKCE S256.
- **Scopes disponibles:** `openid`, `profile`, `email`.
- **Algoritmo de firma:** RS256.
- **Tokens de acceso:** JWT con vigencia de 15 minutos.
- **Refresh tokens:** no están habilitados. La app debe iniciar una nueva autorización cuando necesite renovar el acceso.

Usa una biblioteca OIDC mantenida para el lenguaje y framework de la app. No implementes el protocolo, el manejo de JWT o PKCE a mano.

## Endpoints

La aplicación debe leer la configuración desde discovery siempre que su biblioteca lo permita.

| Función | URL |
| --- | --- |
| Emisor | `https://aurentric.com` |
| Discovery | `https://aurentric.com/.well-known/openid-configuration` |
| Autorizar | `https://aurentric.com/api/sso/authorize` |
| Intercambiar código por tokens | `https://aurentric.com/api/sso/token` |
| UserInfo | `https://aurentric.com/api/sso/userinfo` |
| Claves públicas JWKS | `https://aurentric.com/api/sso/jwks` |

El endpoint alternativo `https://aurentric.cachagoaron.workers.dev` sirve el mismo Worker, pero usa `https://aurentric.com` como emisor canónico. Para evitar errores de `issuer`, usa el dominio canónico en la configuración de la app.

## Registro del cliente

Antes de integrar, un administrador registra la aplicación en `https://aurentric.com/admin/applications`.

Proporciona estos datos:

1. Nombre visible de la aplicación.
2. Tipo de cliente:
   - **Confidential:** backend web que puede proteger un secreto.
   - **Public:** SPA, aplicación móvil o cliente que no puede proteger un secreto.
3. URI de retorno completa y exacta, incluyendo esquema, host, puerto y ruta.
4. Scopes requeridos, normalmente `openid profile email`.

Para desarrollo local, clientes **public** pueden registrar URI HTTP de loopback, como `http://localhost:3000/auth/callback`. Los clientes confidenciales deben usar HTTPS. No se permiten comodines en las URI.

Un cliente confidential recibe `client_id` y `client_secret`; el secreto se muestra una sola vez. Guárdalo como secreto del backend. Los clientes public usan PKCE y no reciben `client_secret`.

## Flujo de inicio de sesión

1. La app inicia un flujo OIDC con la biblioteca elegida. La biblioteca debe generar y conservar `state`, `nonce` y un `code_verifier` PKCE aleatorios; usa método `S256`.
2. Redirige al navegador a `authorization_endpoint` con `response_type=code`, `client_id`, la `redirect_uri` registrada, los scopes, `state`, `nonce`, `code_challenge` y `code_challenge_method=S256`.
3. Aurentric puede pedir inicio de sesión con Google y consentimiento. El usuario vuelve a la URI registrada con `code` y `state`.
4. La app valida el `state` recibido contra el valor guardado en el inicio del flujo. La app también debe dejar que su biblioteca valide `nonce`, firma, emisor, audiencia y expiración del ID token.
5. El backend intercambia el código en `token_endpoint` mediante `POST` `application/x-www-form-urlencoded`, con `grant_type=authorization_code`, el mismo `redirect_uri`, `client_id`, `code` y el `code_verifier` original.
6. Para clientes confidential, autentica el cliente con el secreto mediante `client_secret_basic` o `client_secret_post`, según soporte la biblioteca. Para public, envía PKCE y no envía un secreto.
7. Valida el ID token usando el JWKS del emisor. La audiencia debe corresponder al `client_id`, y `nonce` debe coincidir.
8. Si necesita los claims actuales del usuario, llama a `userinfo_endpoint` con `Authorization: Bearer <access_token>`.
9. Crea la sesión local de la aplicación. Usa `sub` como identificador estable del usuario en Aurentric; no uses el correo como clave primaria.

Deja que la biblioteca OIDC construya las solicitudes y valide las respuestas. Evita almacenar tokens en `localStorage` o exponer secretos de clientes confidential al navegador.

## Sesión, consentimiento y revocación

- Una autorización nueva puede mostrar consentimiento. Si el usuario ya autorizó todos los scopes solicitados y no los revocó, Aurentric puede completar el flujo sin volver a mostrarlo.
- La aplicación debe mantener su propia sesión local. Cerrar sesión en la app no cierra automáticamente la sesión central de Aurentric.
- El usuario puede revocar la autorización desde `https://aurentric.com/accounts`. Aurentric revoca los access tokens guardados para esa aplicación; la app debe manejar respuestas de token inválido y pedir una nueva autorización.
- No dependas de refresh tokens: actualmente no se emiten. El access token vence a los 15 minutos.

## Configuración sugerida en la biblioteca OIDC

Usa estos valores conceptuales y adapta los nombres a la biblioteca/framework de la aplicación:

```text
issuer: https://aurentric.com
client_id: <client_id emitido al registrar la app>
client_secret: <solo para clientes confidential; secreto de servidor>
redirect_uri: <URI idéntica a la registrada>
scopes: openid profile email
response_type: code
code_challenge_method: S256
```

Deja que la biblioteca descubra `authorization_endpoint`, `token_endpoint`, `userinfo_endpoint` y `jwks_uri` desde el documento OIDC. Si la biblioteca no admite discovery, usa las URLs de la sección Endpoints.

## Pruebas antes de entregar

- Discovery responde JSON y el campo `issuer` es exactamente `https://aurentric.com`.
- JWKS responde un conjunto de claves públicas RSA; nunca copies ni publiques `SSO_PRIVATE_KEY`.
- La URI de retorno de la app coincide exactamente con la registrada.
- El flujo completo valida `state`, PKCE S256, `nonce`, firma RS256, `iss` y `aud`.
- Se prueban scopes autorizados y consentimiento inicial, además de revocación desde `/accounts`.
- La app no depende de refresh tokens y gestiona la expiración del access token.

## Notas de implementación del proveedor

- El endpoint de autorización requiere exactamente un `state`, un `nonce`, un `code_challenge` y `code_challenge_method=S256`.
- Los códigos de autorización expiran en 60 segundos y solo se pueden usar una vez.
- Las solicitudes de autorización pendientes expiran en 10 minutos.
- Los scopes se validan contra los que tenga configurados el registro de la aplicación; `openid` es obligatorio.
- Si el cliente recibe errores OIDC, valida primero que `SSO_ISSUER`, `SSO_PRIVATE_KEY` y `SSO_KEY_ID` estén presentes en el Worker desplegado y que `SSO_ISSUER` sea el origen público canónico.
