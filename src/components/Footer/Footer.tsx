export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold font-lato text-gray-900 tracking-tight">LusoJack</span>
            <p className="mt-4 text-gray-500 max-w-md">
              Empowering teams to build better software, faster. The Editor's Choice for modern SaaS development workflows.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Integrations</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} LusoJack Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
