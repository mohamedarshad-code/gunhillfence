import Link from "next/link";
import { Mail, Phone, MapPin, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-fenceco-dark text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand & About */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Gun Hill <span className="text-fenceco-primary">Fence Co</span>
            </h3>
            <p className="text-sm leading-relaxed text-white/60">
              The premier full-service fence contractor serving the Tri-state area since 1959. Providing true investment grade protection for your properties.
            </p>
            <div className="flex items-center gap-4 pt-2">
               <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-fenceco-primary transition-colors text-white">
                 <Facebook className="w-5 h-5" />
               </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-sm hover:text-fenceco-primary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-fenceco-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <a href="tel:9144231000" className="block hover:text-white transition-colors">(914) 423-1000</a>
                  <a href="tel:8006603362" className="block hover:text-white transition-colors mt-1">(800) 660-FENCE</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-fenceco-primary shrink-0" />
                <a href="mailto:gunhillfence@gmail.com" className="text-sm hover:text-white transition-colors">
                  gunhillfence@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-fenceco-primary shrink-0 mt-0.5" />
                <address className="text-sm not-italic text-white/60">
                  4171 Boston Rd<br />
                  Bronx, NY 10466
                </address>
              </li>
            </ul>
          </div>

          {/* Hours & Service Area */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Business Hours</h4>
            <ul className="space-y-2 text-sm text-white/60 mb-8">
              <li className="flex justify-between"><span>Mon - Fri:</span> <span className="text-white">7:00 AM - 5:00 PM</span></li>
              <li className="flex justify-between"><span>Saturday:</span> <span className="text-white">9:00 AM - 2:00 PM</span></li>
              <li className="flex justify-between"><span>Sunday:</span> <span className="text-white">Closed</span></li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Gun Hill Fence Co Inc. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-white/50">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
