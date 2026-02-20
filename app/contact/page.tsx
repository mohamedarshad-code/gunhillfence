import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export const metadata = {
  title: "Contact Us | Gun Hill Fence Co",
  description: "Get in touch with Gun Hill Fence Co for a free estimate. We serve New York, New Jersey, and Connecticut. Call us at 914-423-1000.",
};

const serviceAreas = [
  { state: "New York", areas: ["Bronx", "Brooklyn", "Manhattan", "Queens", "Westchester County", "Tri-State Metro"] },
  { state: "New Jersey", areas: ["Newark", "Jersey City", "Paterson", "Elizabeth", "Edison"] },
  { state: "Connecticut", areas: ["Bridgeport", "New Haven", "Stamford", "Waterbury", "Norwalk", "Danbury"] },
];

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header Banner */}
      <section className="bg-fenceco-light py-24 pb-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/20 z-0"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-fenceco-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-fenceco-primary/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-fenceco-primary/10 text-fenceco-primary font-bold tracking-wider mb-6 text-sm uppercase">
            Let's Talk
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-fenceco-dark tracking-tight">Contact Us</h1>
          <p className="text-xl text-fenceco-text max-w-2xl mx-auto leading-relaxed">
            Get a free estimate today. Our fence experts are ready to help.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12">
          
          {/* Left Column: Info & Areas */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-fenceco-light/50 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-fenceco-primary/5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 group-hover:bg-fenceco-primary/10 transition-colors"></div>
              <h2 className="text-3xl font-extrabold text-fenceco-dark mb-8 tracking-tight">Our Information</h2>
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-fenceco-primary/10 flex flex-shrink-0 items-center justify-center">
                    <Phone className="w-7 h-7 text-fenceco-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-fenceco-dark text-lg mb-1">Call Us</h3>
                    <a href="tel:9144231000" className="block text-fenceco-text hover:text-fenceco-primary transition-colors text-lg">(914) 423-1000</a>
                    <a href="tel:8006603362" className="block text-fenceco-text hover:text-fenceco-primary transition-colors text-lg">(800) 660-FENCE (3362)</a>
                    <a href="tel:7183245000" className="block text-fenceco-text hover:text-fenceco-primary transition-colors text-lg">(718) 324-5000</a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-fenceco-primary/10 flex flex-shrink-0 items-center justify-center">
                    <Mail className="w-7 h-7 text-fenceco-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-fenceco-dark text-lg mb-1">Email Us</h3>
                    <a href="mailto:gunhillfence@gmail.com" className="block text-fenceco-text hover:text-fenceco-primary transition-colors text-lg">gunhillfence@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-fenceco-primary/10 flex flex-shrink-0 items-center justify-center">
                    <MapPin className="w-7 h-7 text-fenceco-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-fenceco-dark text-lg mb-1">Visit Us</h3>
                    <address className="text-fenceco-text not-italic text-lg">
                      4171 Boston Rd<br />
                      Bronx, NY 10466
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-fenceco-primary/10 flex flex-shrink-0 items-center justify-center">
                    <Clock className="w-7 h-7 text-fenceco-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-fenceco-dark text-lg mb-1">Business Hours</h3>
                    <ul className="text-fenceco-text space-y-1 text-lg">
                      <li>Mon-Fri: 07:00 AM - 05:00 PM</li>
                      <li>Sat: 9:00 AM - 02:00 PM</li>
                      <li>Sun: Closed</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div className="bg-fenceco-dark rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-fenceco-primary/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
              <h2 className="text-3xl font-extrabold mb-3 tracking-tight relative z-10">Areas We Serve</h2>
              <p className="text-white/70 mb-8 border-b border-white/10 pb-6 relative z-10 text-lg">
                Providing top-quality fencing to the entire Tri-State Metro area.
              </p>

              <div className="space-y-8 relative z-10">
                {serviceAreas.map((region, idx) => (
                  <div key={idx}>
                    <h3 className="text-xl font-bold text-fenceco-primary mb-4">{region.state}</h3>
                    <ul className="grid grid-cols-2 gap-3 text-white/80">
                      {region.areas.map((area, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-fenceco-primary flex-shrink-0" />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-10 lg:p-14 rounded-[3rem] shadow-2xl border border-fenceco-light/50 sticky top-28">
              <div className="mb-10">
                <h2 className="text-4xl font-extrabold text-fenceco-dark mb-4 tracking-tight">Send a Message</h2>
                <p className="text-fenceco-text text-lg">Fill out the form below and we'll get back to you as soon as possible with your free estimate.</p>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-fenceco-dark mb-2 uppercase tracking-wide">First Name</label>
                    <input type="text" className="w-full px-5 py-4 rounded-xl border-2 border-fenceco-light bg-fenceco-light/30 focus:bg-white focus:ring-4 focus:ring-fenceco-primary/10 focus:border-fenceco-primary outline-none transition-all text-fenceco-dark font-medium" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-fenceco-dark mb-2 uppercase tracking-wide">Last Name</label>
                    <input type="text" className="w-full px-5 py-4 rounded-xl border-2 border-fenceco-light bg-fenceco-light/30 focus:bg-white focus:ring-4 focus:ring-fenceco-primary/10 focus:border-fenceco-primary outline-none transition-all text-fenceco-dark font-medium" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-fenceco-dark mb-2 uppercase tracking-wide">Email Address</label>
                  <input type="email" className="w-full px-5 py-4 rounded-xl border-2 border-fenceco-light bg-fenceco-light/30 focus:bg-white focus:ring-4 focus:ring-fenceco-primary/10 focus:border-fenceco-primary outline-none transition-all text-fenceco-dark font-medium" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-fenceco-dark mb-2 uppercase tracking-wide">Phone Number</label>
                  <input type="tel" className="w-full px-5 py-4 rounded-xl border-2 border-fenceco-light bg-fenceco-light/30 focus:bg-white focus:ring-4 focus:ring-fenceco-primary/10 focus:border-fenceco-primary outline-none transition-all text-fenceco-dark font-medium" placeholder="(555) 123-4567" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-fenceco-dark mb-2 uppercase tracking-wide">Additional Details / Message</label>
                  <textarea rows={5} className="w-full px-5 py-4 rounded-xl border-2 border-fenceco-light bg-fenceco-light/30 focus:bg-white focus:ring-4 focus:ring-fenceco-primary/10 focus:border-fenceco-primary outline-none transition-all resize-none text-fenceco-dark font-medium" placeholder="Tell us about your fencing needs..."></textarea>
                </div>
                <button type="button" className="w-full flex justify-center items-center gap-2 bg-fenceco-primary hover:bg-orange-600 text-white font-bold py-5 rounded-xl transition-all shadow-lg hover:shadow-xl shadow-fenceco-primary/30 text-lg">
                  <Send className="w-5 h-5" /> Submit Request
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
