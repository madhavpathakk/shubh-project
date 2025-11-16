import { Check, Shield, Zap } from 'lucide-react';

export default function About() {
  const workflow = [
    'A citizen reports flooding in their area through the mobile app',
    'AI checks soil type, drainage history, and climate data',
    'System recommends adaptive drainage solutions',
    'Verified architects receive project notification',
    'Lab tests materials for quality compliance',
    'Government approves and monitors construction',
    'Project completed with continuous monitoring'
  ];

  const techStack = [
    { component: 'Frontend', tech: 'React & Modern Web Technologies' },
    { component: 'Backend', tech: 'Python + TensorFlow AI Engine' },
    { component: 'Database', tech: 'Cloud Infrastructure (AWS/GCP)' },
    { component: 'GIS Integration', tech: 'Geographic Information Systems' },
    { component: 'Security', tech: 'End-to-End Encryption & Blockchain' },
    { component: 'AI Core', tech: 'Predictive Models & Neural Networks' }
  ];

  const future = [
    'IoT integration for real-time infrastructure monitoring',
    'Collaboration with ISRO for satellite data analysis',
    'Partnership with NITI Aayog for policy alignment',
    'Global adaptation for developing nations',
    'Advanced AI for climate prediction and resilience'
  ];

  return (
    <section className="pt-24 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About Smart Infra AI</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Smart Infra AI envisions a nation where technology and citizen collaboration create resilient, sustainable cities that serve every Indian.
          </p>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Technical Framework</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border-2 border-gray-200 hover:border-[#FF9933] transition-all hover:shadow-lg animate-fadeIn"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <Shield className="text-[#FF9933] mb-3" size={32} />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.component}</h3>
                <p className="text-gray-600">{item.tech}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#FF9933]/10 to-[#138808]/10 rounded-2xl p-8 md:p-12 mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <Zap className="text-[#FF9933] mr-3" size={36} />
            Example Workflow
          </h2>
          <div className="space-y-6">
            {workflow.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start animate-slideInLeft"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="flex-shrink-0 w-10 h-10 bg-[#FF9933] text-white rounded-full flex items-center justify-center font-bold mr-4">
                  {idx + 1}
                </div>
                <p className="text-gray-800 pt-2 text-lg">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="animate-slideInLeft">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Innovation & Originality</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Smart Infra AI is the first comprehensive platform in India to integrate AI-driven urban planning with citizen participation, government coordination, and material verification in one unified system.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our approach combines cutting-edge technology with grassroots engagement, ensuring that smart cities are not just technologically advanced but also socially inclusive and environmentally sustainable.
            </p>
          </div>

          <div className="animate-slideInRight">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Future Scope</h2>
            <ul className="space-y-3">
              {future.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <Check className="text-[#138808] mr-3 mt-1 flex-shrink-0" size={24} />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
