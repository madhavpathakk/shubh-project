import { Leaf, Briefcase, Users, TrendingUp } from 'lucide-react';

export default function Impact() {
  const sustainability = [
    'Less waste through AI-optimized material usage',
    'Renewable materials prioritization in design',
    'Climate-resilient infrastructure planning',
    'Supports UN SDG 9, 11, and 13'
  ];

  const employment = [
    {
      title: 'Primary Sector Boost',
      desc: 'Increased demand for sustainable raw materials and eco-friendly construction supplies'
    },
    {
      title: 'Secondary Expansion',
      desc: 'Growth in manufacturing of smart building materials and IoT devices'
    },
    {
      title: 'Tertiary Growth',
      desc: 'Surge in tech jobs, data analytics, AI development, and urban planning roles'
    },
    {
      title: 'Direct Job Creation',
      desc: '50,000+ jobs in platform development, maintenance, and support services'
    },
    {
      title: 'Skill Development',
      desc: 'Training programs for architects, engineers, and citizens in smart technologies'
    },
    {
      title: 'Long-Term Outcome',
      desc: 'Self-sustaining ecosystem of skilled professionals driving urban innovation'
    }
  ];

  return (
    <section className="pt-24 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Impact</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Creating sustainable cities while driving economic growth and employment across India
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="animate-slideInLeft">
            <div className="flex items-center mb-8">
              <Leaf className="text-[#138808] mr-4" size={48} />
              <h2 className="text-3xl font-bold text-gray-900">Sustainability Impact</h2>
            </div>
            <div className="bg-gradient-to-br from-[#138808]/10 to-[#138808]/5 rounded-2xl p-8">
              <ul className="space-y-4">
                {sustainability.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start animate-fadeIn"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="w-8 h-8 bg-[#138808] rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <span className="text-gray-800 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="animate-slideInRight">
            <div className="flex items-center mb-8">
              <Briefcase className="text-[#FF9933] mr-4" size={48} />
              <h2 className="text-3xl font-bold text-gray-900">Economic Impact</h2>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-[#FF9933]/10 to-[#FF9933]/5 rounded-xl p-6 text-center">
                <TrendingUp className="text-[#FF9933] mx-auto mb-3" size={40} />
                <div className="text-4xl font-bold text-gray-900 mb-2">50K+</div>
                <div className="text-sm text-gray-700">Direct Jobs</div>
              </div>
              <div className="bg-gradient-to-br from-[#138808]/10 to-[#138808]/5 rounded-xl p-6 text-center">
                <Users className="text-[#138808] mx-auto mb-3" size={40} />
                <div className="text-4xl font-bold text-gray-900 mb-2">100+</div>
                <div className="text-sm text-gray-700">Smart Cities</div>
              </div>
              <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-xl p-6 text-center">
                <Leaf className="text-blue-600 mx-auto mb-3" size={40} />
                <div className="text-4xl font-bold text-gray-900 mb-2">30%</div>
                <div className="text-sm text-gray-700">Waste Reduction</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-xl p-6 text-center">
                <TrendingUp className="text-purple-600 mx-auto mb-3" size={40} />
                <div className="text-4xl font-bold text-gray-900 mb-2">₹500B+</div>
                <div className="text-sm text-gray-700">Economic Value</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Employment & Economic Growth</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {employment.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#FF9933] hover:shadow-lg transition-all animate-fadeIn"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF9933] to-[#138808] rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#FF9933] to-[#138808] rounded-2xl p-8 md:p-12 text-white text-center animate-fadeIn">
          <blockquote className="text-2xl md:text-3xl font-semibold mb-4 italic">
            "Empowering India's urban future through technology, sustainability, and citizen collaboration"
          </blockquote>
          <p className="text-lg opacity-90">— Hardik Rawat, Founder, Smart Infra AI</p>
        </div>
      </div>
    </section>
  );
}
