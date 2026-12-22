import React from 'react'
import { Check, Compass, Lightbulb, Rocket, Wrench } from 'lucide-react'

const steps = [
  { number: '01', icon: Compass, title: 'Elegimos la oportunidad', text: 'Conocemos el problema, el mercado y al equipo fundador para evaluar el potencial de la propuesta.' },
  { number: '02', icon: Lightbulb, title: 'Validamos el negocio', text: 'Contrastamos la necesidad con usuarios y definimos el producto, el modelo y los próximos hitos.' },
  { number: '03', icon: Wrench, title: 'Invertimos y construimos', text: 'Alineamos capital, equipo y alcance para crear un producto inicial que pueda ponerse a prueba.' },
  { number: '04', icon: Rocket, title: 'Lanzamos y crecemos', text: 'Acompañamos la salida al mercado, medimos resultados y preparamos la siguiente etapa de crecimiento.' },
]

export function VentureProcessSection() {
  return (
    <section id="proceso" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0071e3]">Cómo trabajamos</p>
          <h2 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#1d1d1f] sm:text-4xl">
            De la oportunidad a una empresa en marcha.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6e6e73]">
            Cada startup avanza con objetivos claros, decisiones compartidas y recursos alineados a su etapa.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, icon: Icon, title, text }) => (
            <li key={number} className="rounded-3xl border border-black/[0.07] bg-[#fbfbfd] p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#86868b]">{number}</span>
                <Icon className="h-5 w-5 text-[#0071e3]" />
              </div>
              <h3 className="mt-7 font-['Space_Grotesk'] text-lg font-bold text-[#1d1d1f]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6e6e73]">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-[#86868b]">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#34c759]" />
          La inversión y la participación se confirman únicamente después de la evaluación y la firma de acuerdos definitivos.
        </div>
      </div>
    </section>
  )
}
