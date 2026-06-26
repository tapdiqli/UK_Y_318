import Image from 'next/image';
import Link from 'next/link';

export default function TopBar() {
  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex-shrink-0 flex items-center">
          <Link href="/">
            <Image src="/logo.svg" alt="LusoJack Logo" width={150} height={45} className="h-10 w-auto" priority />
          </Link>
        </div>
        <nav className="hidden md:flex space-x-8">
          <Link href="#features" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Features</Link>
          <Link href="#pricing" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Pricing</Link>
          <Link href="#faq" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">FAQ</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link href="/login" className="hidden sm:block text-gray-600 hover:text-blue-600 font-medium transition-colors">Log in</Link>
          <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md font-medium transition-colors shadow-sm">Get Started</Link>
        </div>
      </div>
    </header>
  );
}
