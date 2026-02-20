import Link from "next/link";
import { ShieldCheck, HardHat, Building2, ChevronRight, Star, Clock, CheckCircle2, Factory, Home } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-fenceco-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-2xl relative z-10">
              <span className="inline-block py-1 font-semibold text-fenceco-primary tracking-wider mb-4 uppercase text-sm">
                Licensed & Insured
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-fenceco-dark tracking-tight mb-6 leading-tight">
                Fence service in <span className="text-fenceco-primary">the Tri-State Area</span>
              </h1>
              <p className="text-xl text-fenceco-text mb-10 font-light leading-relaxed">
                With <span className="font-semibold text-fenceco-dark">50+</span> years of experience, we are the Tri-State's <span className="font-semibold text-fenceco-dark">#1 top-rated</span> company known for flawless installations, transparent pricing, and fences built to last.
              </p>
              
              <div className="flex flex-wrap gap-6 mb-12">
                <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100/50">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">G</div>
                  <div>
                    <div className="font-bold text-fenceco-dark flex items-center gap-1">4.9 <Star className="w-4 h-4 fill-yellow-400 text-yellow-400"/></div>
                    <div className="text-xs text-fenceco-text font-medium uppercase tracking-wider">2K+ Reviews</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100/50">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">f</div>
                  <div>
                    <div className="font-bold text-fenceco-dark flex items-center gap-1">5.0 <Star className="w-4 h-4 fill-yellow-400 text-yellow-400"/></div>
                    <div className="text-xs text-fenceco-text font-medium uppercase tracking-wider">2K+ Reviews</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Link 
                  href="/contact"
                  className="px-8 py-4 rounded-full bg-fenceco-primary hover:bg-orange-600 text-white font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 w-full sm:w-auto text-center"
                >
                  Get a quote
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-fenceco-primary/10 rounded-[3rem] transform rotate-3 z-0 translate-x-4 translate-y-4" />
              <img 
                src="/tanya-barrow-AzlmAJp7Mho-unsplash.jpg" 
                alt="Gun Hill Fence Installation" 
                className="relative z-10 rounded-[2.5rem] shadow-2xl object-cover h-[500px] lg:h-[650px] w-full"
              />
              
              {/* Owner Quote floating card */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl z-20 max-w-[280px] border border-slate-100/50 hidden md:block">
                <p className="text-base italic text-fenceco-dark font-medium leading-relaxed mb-6">"Building fences with trust & care since 1959."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden shrink-0">
                    <img src="/tanya-barrow-AzlmAJp7Mho-unsplash.jpg" alt="Owner" className="w-full h-full object-cover"/>
                  </div>
                  <div>
                    <div className="font-bold text-fenceco-dark text-sm">Gun Hill Team</div>
                    <div className="text-xs text-fenceco-text">Founders</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-fenceco-primary font-bold tracking-wider uppercase text-sm mb-3">Reviews</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-fenceco-dark mb-6 tracking-tight leading-tight">Hear it straight from our customers</h3>
              <p className="text-lg text-fenceco-text">
                We've helped thousands of homeowners and businesses protect and beautify their properties. See what they say.
              </p>
            </div>
            <Link href="#" className="hidden md:inline-flex items-center gap-1 font-semibold text-fenceco-dark hover:text-fenceco-primary transition-colors pb-2">
              View all reviews <ChevronRight className="w-5 h-5"/>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Excellent work! The team installed our fence quickly and the quality is outstanding. Highly recommended.", author: "Sarah M.", type: "Home owner" },
              { text: "Professional, on time, and very detail-oriented. Our backyard looks completely transformed. I recommend Gun Hill.", author: "David P.", type: "Business owner" },
              { text: "From consultation to installation, everything was smooth. The new fence adds so much value to our home.", author: "James L.", type: "Home owner" }
            ].map((review, i) => (
              <div key={i} className="bg-fenceco-light p-8 rounded-3xl flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-blue-500 shadow-sm">G</div>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                    </div>
                  </div>
                  <p className="text-lg text-fenceco-dark font-medium leading-relaxed mb-8">"{review.text}"</p>
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-slate-200">
                  <div className="w-12 h-12 bg-slate-300 rounded-full overflow-hidden">
                     <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="User" className="w-full h-full object-cover"/>
                  </div>
                  <div>
                    <p className="font-bold text-fenceco-dark">{review.author}</p>
                    <p className="text-sm text-fenceco-text">{review.type}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-fenceco-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <h2 className="text-fenceco-primary font-bold tracking-wider uppercase text-sm mb-3">Why choose us</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold mb-12 tracking-tight leading-tight pt-2">The fence company you can Rely on</h3>
              
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                     <Star className="w-6 h-6 text-fenceco-primary fill-fenceco-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-3">50+ years of experience</h4>
                    <p className="text-white/60 leading-relaxed text-lg">We've been building fences for decades, delivering expert craftsmanship and reliable results every time.</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                     <ShieldCheck className="w-6 h-6 text-fenceco-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-3">Flawless installation</h4>
                    <p className="text-white/60 leading-relaxed text-lg">Our experienced pros ensure your fence is installed perfectly the first time, built to last.</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                     <Clock className="w-6 h-6 text-fenceco-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-3">Fast & friendly service</h4>
                    <p className="text-white/60 leading-relaxed text-lg">From your first call to project completion, we make the process simple, stress-free, and on schedule.</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                     <HardHat className="w-6 h-6 text-fenceco-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-3">Honest & transparent pricing</h4>
                    <p className="text-white/60 leading-relaxed text-lg">No hidden fees or surprises — just fair quotes and quality work that fits your budget.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-[600px] lg:h-[800px] rounded-[2.5rem] overflow-hidden">
              <img 
                src="/tanya-barrow-AzlmAJp7Mho-unsplash.jpg" 
                alt="Why Choose Us" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-fenceco-dark/80 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-fenceco-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-fenceco-primary font-bold tracking-wider uppercase text-sm mb-3">Process</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-fenceco-dark tracking-tight leading-tight">A stress free process start to finish</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-12 right-12 h-0.5 bg-slate-200 z-0"></div>
            
            {[
              { step: "01", title: "Initial consultation", desc: "We start by understanding your needs and providing a clear, upfront estimate." },
              { step: "02", title: "Design & planning", desc: "Our team helps you choose the right style and materials for your property." },
              { step: "03", title: "Professional installation", desc: "We install your fence with precision and care for long-lasting results." },
              { step: "04", title: "Final inspection", desc: "We review the work together to ensure your complete satisfaction." }
            ].map((p, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white border-4 border-fenceco-light text-fenceco-primary font-extrabold text-xl flex items-center justify-center shadow-lg mb-8">
                  {p.step}
                </div>
                <h4 className="text-xl font-bold text-fenceco-dark mb-4">{p.title}</h4>
                <p className="text-fenceco-text leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-fenceco-light rounded-full blur-[120px] transform translate-x-1/2 -translate-y-1/2 -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5 relative z-10">
              <div className="sticky top-32">
                <h2 className="text-fenceco-primary font-bold tracking-wider uppercase text-sm mb-3">Services</h2>
                <h3 className="text-4xl md:text-5xl font-extrabold text-fenceco-dark tracking-tight leading-tight mb-8">Expert installation & repair services</h3>
                <p className="text-lg text-fenceco-text leading-relaxed mb-10">
                  We provide professional fence installation, repair, and custom solutions to match your style and needs. Our goal is to enhance your property's security, privacy, and curb appeal all with reliable service you can trust.
                </p>
                <Link 
                  href="/services"
                  className="inline-flex px-8 py-4 rounded-full bg-fenceco-dark hover:bg-slate-800 text-white font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  View All Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 relative z-10">
              {[
                { num: "01", title: "Residential Fence", desc: "Expert installation of wood, vinyl, chain-link, and PVC fences designed for durability, security, and style for your home." },
                { num: "02", title: "Commercial Security", desc: "Protect your business assets with durable chain-link, commercial steel gates, and high-security privacy enclosures." },
                { num: "03", title: "Industrial Installations", desc: "Heavy-duty industrial installations including airport security fencing, panic bar egress, and indoor cages." },
                { num: "04", title: "Fence Repair", desc: "Fast and reliable repair services to fix broken posts, damaged panels, or sagging gates to restore your property's security." },
                { num: "05", title: "DIY Materials", desc: "The largest inventory of fence materials and parts in the local area for contractors and DIY enthusiasts." }
              ].map((s, i) => (
                <div key={i} className="flex gap-6 p-8 rounded-3xl bg-fenceco-light hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-slate-100 group">
                  <div className="text-3xl font-extrabold text-fenceco-primary/30 group-hover:text-fenceco-primary transition-colors font-mono tracking-tighter pt-1">
                    {s.num}
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-fenceco-dark mb-3 group-hover:text-fenceco-primary transition-colors">{s.title}</h4>
                    <p className="text-fenceco-text leading-relaxed text-lg">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Us Teaser */}
      <section className="py-24 bg-fenceco-dark text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-fenceco-primary font-bold tracking-wider uppercase text-sm mb-3">About Us</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-8">50+ Years of trusted fencing experience</h3>
          <p className="text-xl text-white/70 leading-relaxed mb-12">
            Professional fencing solutions for homes & businesses, combining durability, precision, and craftsmanship. We take the time to understand your needs, use high-quality materials, and keep the process clear and stress-free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
             <Link 
                href="/about"
                className="px-8 py-4 rounded-full bg-fenceco-primary hover:bg-orange-600 text-white font-bold text-lg transition-all shadow-lg hover:shadow-xl shadow-orange-500/20 w-full sm:w-auto"
              >
                More about us
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
