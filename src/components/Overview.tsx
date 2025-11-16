import { AlertTriangle, Target, Lightbulb } from 'lucide-react';

export default function Overview() {
  const problems = [
    'Disorganized urban coordination',
    'Poor material quality',
    'Lack of drainage adaptation',
    'Citizens lack involvement'
  ];

  const modules = [
    { title: 'AI Design & Planning Engine', desc: 'Intelligent algorithms for optimal urban planning' },
    { title: 'Citizen Interaction Portal', desc: 'Direct citizen engagement and feedback system' },
    { title: 'Government Coordination Dashboard', desc: 'Centralized platform for policy implementation' },
    { title: 'Lab & Material Verification System', desc: 'Quality assurance for construction materials' },
    { title: 'Architect Portfolio & Merit System', desc: 'Performance-based architect evaluation' },
    { title: 'Climatic & Regional Suitability Module', desc: 'Climate-responsive infrastructure design' }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Building India's Sustainable Future
          </h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Smart Infra AI is a multi-layered artificial-intelligence platform designed to modernize and coordinate India's urban infrastructure development. It integrates citizens, architects, labs, and government bodies into one unified system for planning, constructing, monitoring, and maintaining environmentally resilient cities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all animate-slideInLeft">
            <div className="flex items-center mb-6">
              <AlertTriangle className="text-red-600 mr-4" size={40} />
              <h3 className="text-2xl font-bold text-gray-900">Problem Statement</h3>
            </div>
            <ul className="space-y-3">
              {problems.map((problem, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-[#FF9933] mr-3 mt-1">●</span>
                  <span className="text-gray-700">{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all animate-slideInRight">
            <div className="flex items-center mb-6">
              <Target className="text-[#138808] mr-4" size={40} />
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Create a unified platform that leverages AI and citizen collaboration to build resilient, sustainable cities aligned with India's Smart Cities Mission.
            </p>
            <div className="flex items-center text-[#FF9933] font-semibold">
              <Lightbulb className="mr-2" size={24} />
              <span>Plan Smart. Build Strong. Live Better.</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Core Modules</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {modules.map((module, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all cursor-pointer animate-fadeIn"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF9933] to-[#138808] rounded-lg mb-4"></div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h4>
                <p className="text-gray-600">{module.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
