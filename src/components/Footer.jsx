import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink2 text-ivory/70 border-t border-ivory/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-4 gap-12">
        <div>
          <p className="font-display text-2xl text-ivory mb-4">
            Dine <span className="text-brass italic">N</span> Fine
          </p>
          <p className="text-sm leading-relaxed max-w-xs">
            A seasonal tasting-menu restaurant with a rooftop terrace,
            an open kitchen, and a table kept just for you.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="hover:text-brasslight transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-brasslight transition-colors">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-brass mb-4">Visit</p>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin size={16} className="shrink-0 mt-0.5" />
              <span>14th Floor, Horizon Tower, Vijayapura, Karnataka</span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="shrink-0 mt-0.5" />
              <span>+91 90000 00000</span>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="shrink-0 mt-0.5" />
              <span>reservations@dinenfine.com</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-brass mb-4">Hours</p>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between gap-8">
              <span>Tue &ndash; Fri</span>
              <span>6:00 PM &ndash; 11:00 PM</span>
            </li>
            <li className="flex justify-between gap-8">
              <span>Sat &ndash; Sun</span>
              <span>1:00 PM &ndash; 11:30 PM</span>
            </li>
            <li className="flex justify-between gap-8">
              <span>Monday</span>
              <span>Closed</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-brass mb-4">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><a href="#philosophy" className="hover:text-brasslight transition-colors">Philosophy</a></li>
            <li><a href="#menu" className="hover:text-brasslight transition-colors">Menu</a></li>
            <li><a href="#gallery" className="hover:text-brasslight transition-colors">Gallery</a></li>
            <li><a href="#reserve" className="hover:text-brasslight transition-colors">Reserve</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-ivory/40 font-mono">
          <p>&copy; {new Date().getFullYear()} Dine N Fine. All rights reserved.</p>
          <p>Built for an evening well spent.</p>
        </div>
      </div>
    </footer>
  )
}
