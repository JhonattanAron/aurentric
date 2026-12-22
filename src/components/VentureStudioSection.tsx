import React from 'react'
import { ArrowRight, Coins, Code2, Handshake, Sparkles } from 'lucide-react'

const contributions = [
  {
    icon: Coins,
    title: 'Capital para avanzar',
    text: 'Invertimos en proyectos seleccionados para validar la oportunidad, construir el producto y preparar su lanzamiento.',
  },
  {
    icon: Code2,
    title: 'Equipo que construye',
    text: 'Sumamos estrategia de producto, diseño y desarrollo para convertir la idea en una solución digital real.',
  },
  {
    icon: Handshake,
    title: 'Socios en la ejecución',
    text: 'Trabajamos junto al equipo fundador. Capital, responsabilidades y participación se acuerdan para cada startup.',
  },
]

export function VentureStudioSection() {
  return (
    <section id="venture-studio" className="relative overflow-hidden border-t border-black/[0.05] bg-[#fbfbfd] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#eef2ff] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#4f46e5]">
            <Sparkles className="h-3.5 w-3.5" /> Aurentric Venture Studio
          </span>
          <h2 className="mt-5 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#1d1d1f] sm:text-5xl">
            Capital y tecnología para convertir ideas en startups.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6e6e73] sm:text-lg">
            Co-creamos empresas digitales con fundadores. Aportamos inversión y capacidad tecnológica para validar oportunidades, construir productos y llevarlos al mercado.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {contributions.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-black/[0.07] bg-white p-7 shadow-sm sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5f5f7] text-[#4f46e5]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-['Space_Grotesk'] text-xl font-bold tracking-tight text-[#1d1d1f]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6e6e73]">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-6 rounded-3xl bg-[#111827] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">Una alianza para construir</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              Cada oportunidad se evalúa de forma individual. Si existe encaje, acordamos la inversión, el trabajo del estudio, los objetivos y la participación antes de iniciar.
            </p>
          </div>
          <a href="#contacto" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition hover:bg-indigo-100">
            Presentar mi startup <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
