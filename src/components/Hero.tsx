import { ChevronDown } from 'lucide-react';

interface HeroProps {
  setCurrentPage: (page: string) => void;
}

export default function Hero({ setCurrentPage }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden mt-16">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl animate-fadeIn">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Smart Infra AI
        </h1>
        <h2 className="text-2xl md:text-4xl text-white mb-4 font-semibold">
          Unified Digital Platform for Sustainable Urban Development
        </h2>
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
          Connecting citizens, architects, labs, and governments to build resilient cities for India's 100 Smart Cities goal by 2030
        </p>
        <button
          onClick={() => setCurrentPage('features')}
          className="bg-[#FF9933] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#e88829] transition-all hover:scale-105 shadow-lg"
        >
          Learn More
        </button>
      </div>

      <button
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
}
