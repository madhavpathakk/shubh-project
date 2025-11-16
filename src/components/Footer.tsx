export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-[#FF9933] mb-4">Smart Infra AI</h3>
            <p className="text-gray-400 leading-relaxed">
              Building India's sustainable urban future through technology, innovation, and citizen collaboration.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-[#FF9933] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#FF9933] transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#FF9933] transition-colors">
                  Data Protection
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Compliance</h4>
            <ul className="space-y-2 text-gray-400">
              <li>✓ DPDP Act 2023 Compliant</li>
              <li>✓ End-to-End Encryption</li>
              <li>✓ WCAG 2.1 AA Accessible</li>
              <li>✓ ISO 27001 Standards</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 Smart Infra AI by Hardik Rawat. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <span className="text-gray-400 text-sm">Supported by:</span>
            <span className="text-[#FF9933] font-semibold">Smart Cities Mission</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
