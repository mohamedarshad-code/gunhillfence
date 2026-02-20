import { Users, History, Award, CheckCircle, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "About Us | Gun Hill Fence Co",
  description: "Learn more about Gun Hill Fence Co. A family-owned fencing business serving the Bronx and Tri-state area since 1959 with a commitment to quality and integrity.",
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-fenceco-light py-24 pb-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/20 z-0"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-fenceco-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-fenceco-primary/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-fenceco-primary/10 text-fenceco-primary font-bold tracking-wider mb-6 text-sm uppercase">
            Our Heritage
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-fenceco-dark tracking-tight">About Gun Hill Fence</h1>
          <p className="text-xl text-fenceco-text max-w-2xl mx-auto leading-relaxed">
            A family-owned legacy of quality, integrity, and hard work serving the Tri-state area since 1959.
          </p>
        </div>
      </section>

      {/* Values Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: History,
              title: "Established 1959",
              desc: "Over five decades of providing top-tier fencing solutions tailored to our community's needs."
            },
            {
              icon: Users,
              title: "Family Owned",
              desc: "We treat every property we work on with the same care and dedication we would give our own."
            },
            {
              icon: Award,
              title: "Highest Quality",
              desc: "The largest inventory of premium fence materials and parts in the local Tri-state area."
            }
          ].map((val, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-fenceco-light/50 text-center transform transition duration-300 hover:-translate-y-2">
               <div className="w-20 h-20 bg-fenceco-primary/10 text-fenceco-primary rounded-full flex items-center justify-center mx-auto mb-6">
                 <val.icon className="w-10 h-10" />
               </div>
               <h3 className="text-2xl font-bold text-fenceco-dark mb-4">{val.title}</h3>
               <p className="text-fenceco-text leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] overflow-hidden p-8 lg:p-16 border border-fenceco-light shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="relative">
              <div className="absolute inset-0 bg-fenceco-primary/5 rounded-[2.5rem] transform -rotate-2 z-0 scale-105" />
              <img 
                src="/tanya-barrow-AzlmAJp7Mho-unsplash.jpg" 
                alt="Gun Hill Fence Co Team" 
                className="relative z-10 w-full h-[500px] object-cover rounded-[2.5rem] shadow-lg"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-[2rem] shadow-xl z-20 hidden md:flex items-center gap-4 border border-fenceco-light/50">
                <div className="w-14 h-14 bg-fenceco-primary/10 rounded-full flex justify-center items-center">
                  <ShieldCheck className="w-7 h-7 text-fenceco-primary" />
                </div>
                <div>
                  <p className="text-fenceco-text font-bold text-sm tracking-wide uppercase mb-1">Trusted Since</p>
                  <p className="text-fenceco-dark font-black text-3xl leading-none">1959</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-fenceco-primary font-bold tracking-wider mb-3 uppercase text-sm">
                Our History
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-fenceco-dark mb-8 tracking-tight">
                Our Story
              </h2>
              
              <div className="space-y-6 text-fenceco-text text-lg leading-relaxed mb-10">
                <p>
                  We are proud to be one of the longest established fence contractors in New York. From our humble beginnings, we have maintained our core values of honesty, integrity, hard work, and family.
                </p>
                <p>
                  We have the largest inventory in the local area of fence materials and fence parts. From galvanized and color-coated pipe to chain-link fences and stockade wood, we offer true investment-grade protection for your properties.
                </p>
                <p>
                  As a family-owned-and-operated business, we take great pride in our loyal clientele, and we stand behind every job we complete. When you are ready to have a superior fence installed, put our 50+ years of experience to work for you.
                </p>
              </div>
              
              <ul className="space-y-4">
                {[
                  "100% Customer Satisfaction Guarantee",
                  "Proud Supporter of the Wounded Warrior Project",
                  "Vast Inventory for DIY or Professional Installation",
                  "Fully Licensed and Insured"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-fenceco-dark font-semibold text-lg">
                    <div className="w-8 h-8 rounded-full bg-fenceco-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-5 h-5 text-fenceco-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
