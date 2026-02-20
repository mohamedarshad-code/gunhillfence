import { CheckCircle2, ChevronRight, PhoneCall } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Services & Materials | Gun Hill Fence Co",
  description: "Browse our extensive fencing services including Residential, Commercial, and Industrial installations. We offer PVC, Wood, Aluminum, and Chain Link fencing.",
};

const serviceCategories = [
  {
    title: "Residential Fencing",
    description: "Add privacy, security, and curb appeal to your property with our premium residential fencing solutions.",
    image: "/tanya-barrow-AzlmAJp7Mho-unsplash.jpg",
    items: [
      "White Picket Fence",
      "Wood Grain PVC & Custom PVC",
      "Vinyl Fence Installation",
      "Residential Cedar Wood",
      "Ornamental Aluminum Fence",
      "Residential Steel Gates"
    ]
  },
  {
    title: "Commercial Fencing",
    description: "Protect your business's assets with reliable, heavy-duty commercial fences and access control gates.",
    image: "/tanya-barrow-AzlmAJp7Mho-unsplash.jpg",
    items: [
      "Commercial Steel Fence Installation",
      "Enclosure Privacy Slats",
      "NYC Roof Security Fence",
      "Chain Link Enclosures",
      "Indoor Cage Installations",
      "Custom Fence Fabrication"
    ]
  },
  {
    title: "Industrial & Specialized",
    description: "Robust solutions for high-security environments requiring investment-grade protection.",
    image: "/tanya-barrow-AzlmAJp7Mho-unsplash.jpg",
    items: [
      "Airport Security Fence Installation",
      "Bronx Zoo Chainlink Fence",
      "Sports Field Fencing",
      "Chain Link Fence Panic Bar Egress",
      "Intrepid Fence / Railing Installation",
      "Cedar wood with galvanized pipe"
    ]
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header Banner */}
      <section className="bg-fenceco-light py-24 pb-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/20 z-0"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-fenceco-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-fenceco-primary/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-fenceco-primary/10 text-fenceco-primary font-bold tracking-wider mb-6 text-sm uppercase">
            What We Do
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-fenceco-dark tracking-tight">Our Services & Materials</h1>
          <p className="text-xl text-fenceco-text max-w-2xl mx-auto leading-relaxed">
            From expert repairs and security installations to do-it-yourself fence parts.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 font-sans relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {serviceCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-fenceco-light/50 hover:shadow-2xl transition-all duration-300 flex flex-col group">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-fenceco-dark/10 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="p-8 lg:p-10 flex-grow flex flex-col">
                <h3 className="text-2xl font-extrabold text-fenceco-dark mb-3 tracking-tight">{category.title}</h3>
                <p className="text-fenceco-text mb-8 leading-relaxed">{category.description}</p>
                <ul className="space-y-4 mb-8 flex-grow">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-fenceco-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-fenceco-primary" />
                      </div>
                      <span className="text-fenceco-dark font-semibold">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-6 mt-auto border-t border-fenceco-light">
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center justify-center w-full gap-2 bg-fenceco-light hover:bg-fenceco-primary text-fenceco-dark hover:text-white font-bold py-4 rounded-full transition-colors"
                  >
                    Request an Estimate <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DIY Section */}
        <div className="mt-24 bg-fenceco-dark rounded-[3rem] overflow-hidden shadow-2xl text-white relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-fenceco-primary/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center relative z-10">
            <div className="p-10 lg:p-16">
              <span className="inline-block py-1 px-4 rounded-full bg-fenceco-primary/20 text-fenceco-primary text-sm font-bold tracking-wider mb-6 uppercase">
                DO-IT-YOURSELF
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Looking for Fence Materials?</h2>
              <p className="text-white/80 text-lg mb-10 leading-relaxed">
                We have the largest inventory in the local area of fence materials and parts. From galvanized and color-coated pipes to chain-link mesh and stockade wood, we supply everything you need for your DIY project.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:9144231000" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-full bg-fenceco-primary text-white font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-fenceco-primary/30">
                  <PhoneCall className="w-5 h-5" /> Call for Inventory
                </a>
              </div>
            </div>
            
            <div className="h-full hidden lg:block relative min-h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-r from-fenceco-dark via-transparent to-transparent z-10" />
              <img 
                src="/tanya-barrow-AzlmAJp7Mho-unsplash.jpg" 
                alt="Construction Materials" 
                className="absolute inset-0 w-full h-full object-cover" 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
