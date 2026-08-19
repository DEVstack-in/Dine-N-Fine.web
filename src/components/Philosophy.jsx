import Reveal from './ui/Reveal'

const PILLARS = [
  {
    title: 'Season, not stock',
    body: 'The menu is rewritten as ingredients change hands, not on a printing schedule. If it isn\u2019t at its peak, it isn\u2019t on the table.',
  },
  {
    title: 'One kitchen, open',
    body: 'Every course leaves a kitchen you can see from your seat. Nothing plated is a mystery, and nothing rushed is served.',
  },
  {
    title: 'A table, kept',
    body: 'Reservations are paced by hand, not by algorithm, so a room never outruns the kitchen\u2019s attention.',
  },
]

export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-36 grid md:grid-cols-2 gap-14 md:gap-20 items-center">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="/images/open-kitchen.jpg"
              alt="The open kitchen at Dine N Fine, with a wood-fired oven visible from the dining room"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 md:-right-10 bg-wine text-ivory px-7 py-6 max-w-[220px] hidden sm:block">
            <p className="font-display italic text-lg leading-snug">
              &ldquo;The room is quiet enough to hear the kitchen think.&rdquo;
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-mono text-brass text-xs tracking-widest2 uppercase mb-4">
              Our Philosophy
            </p>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.05] mb-8">
              Fine dining, without the theatre it usually asks of you.
            </h2>
            <p className="text-stone leading-relaxed max-w-lg mb-12">
              Dine N Fine was built on a simple disagreement with most tasting
              menus: that ceremony and warmth are opposites. We keep the
              craft and drop the performance &mdash; a kitchen working at full
              precision, in a room built for conversation.
            </p>
          </Reveal>

          <div className="space-y-8">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="flex gap-6 border-t border-ink/10 pt-6">
                  <span className="font-mono text-brass text-sm pt-0.5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-xl mb-1.5">{p.title}</h3>
                    <p className="text-stone text-sm leading-relaxed">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
