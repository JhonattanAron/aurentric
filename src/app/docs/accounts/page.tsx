import Link from 'next/link'

const issuer = 'https://aurentric.com'

// oxlint-disable-next-line react/only-export-components
export const metadata = {
  title: 'Documentación de Aurentric Accounts | Aurentric Platforms',
  description: 'Integra el inicio de sesión de Aurentric Accounts en aplicaciones y agentes autorizados.',
}

export default function AccountsDocumentationPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] px-4 py-12 sm:py-16">
      <article className="mx-auto max-w-3xl rounded-3xl border border-black/[0.08] bg-white p-6 shadow-sm sm:p-10">
        <Link href="/" className="text-sm text-[#0071e3]">← Aurentric Platforms</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#0071e3]">Guía para integradores</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1d1d1f] sm:text-4xl">Aurentric Accounts</h1>
        <p className="mt-4 text-base leading-7 text-[#6e6e73]">Permite que las personas entren a tus aplicaciones con su cuenta Aurentric. La integración usa OpenID Connect sobre OAuth 2.0, con Authorization Code y PKCE S256.</p>

        <section className="mt-10 space-y-3">
          <h2 className="text-xl font-semibold text-[#1d1d1f]">Acceso y aprobación</h2>
          <p className="text-sm leading-6 text-[#6e6e73]">Las aplicaciones de Aurentric pueden registrarse mediante el equipo administrador. Las aplicaciones de terceros requieren aprobación previa. El registro y la emisión de credenciales no son autoservicio. Contacta a <a className="text-[#0071e3]" href="mailto:contacto@aurentric.com">contacto@aurentric.com</a> e incluye el nombre y propósito de la aplicación, responsables, dominios, URLs de retorno y permisos solicitados.</p>
          <p className="text-sm leading-6 text-[#6e6e73]">Una vez aprobada, el equipo registra el cliente y entrega un Client ID. Los clientes confidenciales reciben un secreto que debe guardarse únicamente en el servidor y en un gestor de secretos. Las aplicaciones web públicas, móviles y de escritorio no deben incluir secretos.</p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold text-[#1d1d1f]">Descubrimiento OIDC</h2>
          <p className="text-sm leading-6 text-[#6e6e73]">Usa el documento de descubrimiento para obtener issuer, endpoints y claves públicas actuales.</p>
          <CodeBlock>{`${issuer}/.well-known/openid-configuration`}</CodeBlock>
          <p className="text-sm leading-6 text-[#6e6e73]">La autorización se muestra en una página de Aurentric. Tu aplicación debe abrirla en el navegador del sistema para agentes y clientes nativos.</p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold text-[#1d1d1f]">Flujo de integración</h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-[#6e6e73]">
            <li>Genera un verificador PKCE aleatorio y su desafío S256. Crea también valores aleatorios para <code>state</code> y <code>nonce</code>.</li>
            <li>Redirige al usuario al endpoint de autorización publicado en el documento de descubrimiento. Envía <code>response_type=code</code>, <code>client_id</code>, una <code>redirect_uri</code> registrada, <code>scope</code>, <code>state</code>, <code>nonce</code>, <code>code_challenge</code> y <code>code_challenge_method=S256</code>.</li>
            <li>En el callback, verifica que <code>state</code> coincida con el valor guardado y envía el código al endpoint de token con el mismo <code>redirect_uri</code> y el <code>code_verifier</code>.</li>
            <li>Valida la firma del ID token usando las claves de JWKS, además de <code>iss</code>, <code>aud</code>, expiración y <code>nonce</code>. Crea la sesión local de tu aplicación.</li>
            <li>Si necesitas los datos actuales del perfil, usa el endpoint UserInfo con el access token.</li>
          </ol>
          <p className="text-sm leading-6 text-[#6e6e73]">Los códigos de autorización expiran en aproximadamente 60 segundos. Los access tokens duran 15 minutos. No se emiten refresh tokens en la versión actual, así que una sesión vencida debe iniciar un nuevo flujo de autorización.</p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold text-[#1d1d1f]">Permisos disponibles</h2>
          <ul className="space-y-2 text-sm leading-6 text-[#6e6e73]">
            <li><code>openid</code> es obligatorio e identifica la cuenta mediante el claim <code>sub</code>.</li>
            <li><code>profile</code> permite solicitar nombre e imagen de perfil.</li>
            <li><code>email</code> permite solicitar correo y estado de verificación.</li>
          </ul>
          <p className="text-sm leading-6 text-[#6e6e73]">Solicita únicamente los permisos necesarios. La persona ve los permisos antes de aprobar y puede revocar el acceso desde <a href={`${issuer}/accounts`} className="text-[#0071e3]">su cuenta Aurentric</a>.</p>
        </section>

        <section className="mt-9 space-y-3">
          <h2 className="text-xl font-semibold text-[#1d1d1f]">Notas para agentes y backends</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#6e6e73]">
            <li>Usa una librería OIDC mantenida y el documento de descubrimiento. Evita codificar endpoints o claves de firma.</li>
            <li>El agente debe iniciar el consentimiento en el navegador de la persona. Nunca pidas ni almacenes su contraseña de Aurentric.</li>
            <li>Guarda tokens y verificadores en almacenamiento seguro, limita su exposición en logs y valida audiencia y emisor antes de aceptar una identidad.</li>
            <li>Registra URLs de retorno exactas. En desarrollo local usa únicamente los patrones localhost que acepte la política de clientes públicos. No uses comodines en producción.</li>
          </ul>
        </section>

        <p className="mt-10 border-t border-black/[0.06] pt-5 text-xs leading-5 text-[#86868b]">La disponibilidad de endpoints y funciones está definida por el documento OIDC publicado. Para solicitar acceso o resolver dudas de integración, escribe a contacto@aurentric.com.</p>
      </article>
    </main>
  )
}

function CodeBlock({ children }: { children: string }) {
  return <pre className="overflow-x-auto rounded-xl bg-[#f5f5f7] p-4 text-xs text-[#1d1d1f]"><code>{children}</code></pre>
}

