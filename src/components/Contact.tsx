import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section className="pt-24 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Get In Touch</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Have questions about Smart Infra AI? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="animate-slideInLeft">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>

              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="text-[#FF9933] mr-4 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">contact@smartinfra.ai</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="text-[#FF9933] mr-4 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">+91 (800) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="text-[#FF9933] mr-4 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                    <p className="text-gray-600">
                      Smart Cities Mission<br />
                      Ministry of Housing and Urban Affairs<br />
                      New Delhi, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-[#FF9933] text-white rounded-full flex items-center justify-center hover:bg-[#e88829] transition-colors"
                    aria-label="LinkedIn"
                  >
                    in
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-[#FF9933] text-white rounded-full flex items-center justify-center hover:bg-[#e88829] transition-colors"
                    aria-label="Twitter"
                  >
                    X
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-slideInRight">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
              <p className="text-sm text-gray-600 mb-6">
                Note: This is a demo form. For inquiries, please contact us via email.
              </p>

              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9933] focus:border-transparent outline-none transition-all"
                    placeholder="Enter your name"
                    disabled
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9933] focus:border-transparent outline-none transition-all"
                    placeholder="your.email@example.com"
                    disabled
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9933] focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell us about your inquiry..."
                    disabled
                  ></textarea>
                </div>

                <button
                  type="button"
                  className="w-full bg-gray-300 text-gray-500 px-6 py-3 rounded-lg font-semibold cursor-not-allowed"
                  disabled
                >
                  Demo Form (Contact via Email)
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img
              src="https://images.pexels.com/photos/2249535/pexels-photo-2249535.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="India Map"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
