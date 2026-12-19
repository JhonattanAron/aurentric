import { signIn } from '@/auth'
import Link from 'next/link'

type LoginPageProps = {
  searchParams: Promise<{ returnTo?: string }>
}

export default async function AccountsLoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams
  const returnTo = params.returnTo?.startsWith('/') && !params.returnTo.startsWith('//')
    ? params.returnTo
    : '/accounts'

  async function continueWithGoogle() {
    'use server'
    await signIn('google', { redirectTo: returnTo })
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5f7] px-4 py-16">
      <section className="w-full max-w-md rounded-3xl border border-black/[0.08] bg-white p-8 shadow-sm sm:p-10">
        <Link href="/" className="text-sm font-semibold tracking-tight text-[#1d1d1f]">AURENTRIC</Link>
        <div className="mt-10 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071e3]">Aurentric Accounts</p>
          <h1 className="text-3xl font-bold tracking-tight text-[#1d1d1f]">Inicia sesión con Aurentric</h1>
          <p className="text-sm leading-6 text-[#6e6e73]">Una cuenta para las aplicaciones del ecosistema Aurentric.</p>
        </div>

        <form action={continueWithGoogle} className="mt-8">
          <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-full border border-[#d2d2d7] bg-white px-5 py-3 text-sm font-semibold text-[#1d1d1f] transition hover:bg-[#f5f5f7]">
            <span aria-hidden="true" className="text-base font-bold text-[#4285F4]">G</span>
            Continuar con Google
          </button>
        </form>

        <p className="mt-6 text-center text-xs leading-5 text-[#86868b]">
          Al continuar, autorizas a Google a compartir tu perfil básico y correo con Aurentric.
        </p>
        <Link href="/" className="mt-8 block text-center text-sm font-medium text-[#6e6e73] hover:text-[#1d1d1f]">Cancelar y volver a Aurentric</Link>
      </section>
    </main>
  )
}
