import { Award, Shield, TrendingUp, Users, AlertCircle, Star } from 'lucide-react';
import { useState } from 'react';

export default function Features() {
  const [activeTab, setActiveTab] = useState('architect');

  const architectFeatures = [
    {
      title: 'Verified Profiles',
      desc: 'Complete professional portfolios with credentials and past projects',
      icon: <Award size={32} />
    },
    {
      title: 'Performance-Based Points',
      desc: 'OverallScore = 0.30×PSR + 0.25×MVS + 0.20×CR + 0.10×LM + 0.10×PAC + 0.05×AFP',
      icon: <TrendingUp size={32} />
    },
    {
      title: 'Ranking Board',
      desc: 'Transparent leaderboard showcasing top-performing architects',
      icon: <Star size={32} />
    },
    {
      title: 'Budget Matching',
      desc: 'Smart algorithm matches projects with suitable architects based on budget',
      icon: <Users size={32} />
    }
  ];

  const civicFeatures = [
    {
      title: 'Issue Reporting',
      desc: 'Citizens can report vandalism, maintenance issues, and safety concerns',
      icon: <AlertCircle size={32} />
    },
    {
      title: 'Encrypted Data',
      desc: 'All reports and personal information protected with end-to-end encryption',
      icon: <Shield size={32} />
    },
    {
      title: 'Verification System',
      desc: 'AI-powered verification with CCTV footage and geolocation',
      icon: <Award size={32} />
    },
    {
      title: 'Community Service',
      desc: 'Reward system for positive civic contributions and responsible reporting',
      icon: <Users size={32} />
    }
  ];

  const prodigyFeatures = [
    {
      title: 'Talent Identification',
      desc: 'AI detects exceptional architects based on portfolio scores and innovation',
      icon: <Star size={32} />
    },
    {
      title: 'Exclusive Benefits',
      desc: 'Priority project allocation and government recognition programs',
      icon: <Award size={32} />
    },
    {
      title: 'Gamification',
      desc: 'Challenges, leaderboards, and achievement badges for motivation',
      icon: <TrendingUp size={32} />
    },
    {
      title: 'Skill Development',
      desc: 'Access to advanced training programs and mentorship opportunities',
      icon: <Users size={32} />
    }
  ];

  const tabs = [
    { id: 'architect', label: 'Architect Merit System', features: architectFeatures },
    { id: 'civic', label: 'Civic Sense Module', features: civicFeatures },
    { id: 'prodigy', label: 'Prodigy Detection', features: prodigyFeatures }
  ];

  return (
    <section className="pt-24 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Platform Features</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Comprehensive tools and systems designed for transparent, efficient, and sustainable urban development
          </p>
        </div>

        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#FF9933] text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {tabs.find(tab => tab.id === activeTab)?.features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-fadeIn"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="text-[#FF9933] mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#FF9933] to-[#138808] rounded-2xl p-8 md:p-12 text-white mt-16 animate-fadeIn">
          <h2 className="text-3xl font-bold mb-6">Performance Scoring Breakdown</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <div className="text-4xl font-bold mb-2">30%</div>
              <div className="text-lg font-semibold mb-1">PSR</div>
              <div className="text-sm opacity-90">Project Success Rate</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <div className="text-4xl font-bold mb-2">25%</div>
              <div className="text-lg font-semibold mb-1">MVS</div>
              <div className="text-sm opacity-90">Material Verification Score</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <div className="text-4xl font-bold mb-2">20%</div>
              <div className="text-lg font-semibold mb-1">CR</div>
              <div className="text-sm opacity-90">Client Reviews</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <div className="text-4xl font-bold mb-2">10%</div>
              <div className="text-lg font-semibold mb-1">LM</div>
              <div className="text-sm opacity-90">Legal & Material Compliance</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <div className="text-4xl font-bold mb-2">10%</div>
              <div className="text-lg font-semibold mb-1">PAC</div>
              <div className="text-sm opacity-90">Public Appreciation Count</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <div className="text-4xl font-bold mb-2">5%</div>
              <div className="text-lg font-semibold mb-1">AFP</div>
              <div className="text-sm opacity-90">Affordable Project Fraction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
