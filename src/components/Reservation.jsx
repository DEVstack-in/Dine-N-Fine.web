import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Users, CalendarDays, Clock3 } from 'lucide-react'
import Reveal from './ui/Reveal'
import MagneticButton from './ui/MagneticButton'

const TIMES = ['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM']

function Field({ label, icon: Icon, children }) {
  return (
    <label className="block">
      <span className="flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-ivory/60 mb-2">
        <Icon size={13} /> {label}
      </span>
      {children}
    </label>
  )
}

const inputClasses =
  'w-full bg-transparent border border-ivory/25 focus:border-brass px-4 py-3 text-ivory placeholder:text-ivory/35 outline-none transition-colors'

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false)
  const [time, setTime] = useState('7:30 PM')

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="reserve" className="relative bg-ink text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-25">
        <img
          src="/images/courtyard-dining.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-ink/85" />

      <div className="relative max-w-3xl mx-auto px-6 md:px-10 py-24 md:py-32">
        <Reveal className="text-center mb-12">
          <p className="font-mono text-brass text-xs tracking-widest2 uppercase mb-4">
            Reserve
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">Hold your table</h2>
          <p className="text-ivory/60 max-w-md mx-auto">
            Tables are paced through the evening, so we ask you to book
            ahead &mdash; especially for weekends and parties above four.
          </p>
        </Reveal>

        <Reveal>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border border-brass/40 px-8 py-14 text-center"
            >
              <Check className="mx-auto text-brass mb-4" size={30} />
              <h3 className="font-display text-2xl mb-2">Request received</h3>
              <p className="text-ivory/60 max-w-sm mx-auto">
                We hold your table once it's confirmed by phone or email
                within the next few hours. We look forward to having you.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Full Name" icon={Users}>
                  <input required type="text" placeholder="Your name" className={inputClasses} />
                </Field>
                <Field label="Party Size" icon={Users}>
                  <select required defaultValue="2" className={`${inputClasses} appearance-none`}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n} className="bg-ink">
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                    <option value="9+" className="bg-ink">
                      9+ Guests (private dining)
                    </option>
                  </select>
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Email" icon={Users}>
                  <input required type="email" placeholder="you@email.com" className={inputClasses} />
                </Field>
                <Field label="Phone" icon={Users}>
                  <input required type="tel" placeholder="+91 90000 00000" className={inputClasses} />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Date" icon={CalendarDays}>
                  <input required type="date" className={inputClasses} />
                </Field>
                <Field label="Time" icon={Clock3}>
                  <div className="flex flex-wrap gap-2">
                    {TIMES.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTime(t)}
                        className={`px-3 py-2 text-xs font-mono border transition-colors ${
                          time === t
                            ? 'bg-brass text-ink border-brass'
                            : 'border-ivory/25 text-ivory/70 hover:border-brasslight'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>

              <Field label="Notes (optional)" icon={Users}>
                <textarea
                  rows={3}
                  placeholder="Allergies, an occasion, seating preference..."
                  className={inputClasses}
                />
              </Field>

              <MagneticButton
                type="submit"
                className="w-full bg-brass text-ink font-body text-[12px] tracking-[0.25em] uppercase py-4 hover:bg-brasslight transition-colors"
              >
                Request Reservation
              </MagneticButton>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
