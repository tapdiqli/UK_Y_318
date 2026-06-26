import Link from 'next/link';

export default function SaaSShowcase() {
  return (
    <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center flex flex-col items-center">
      <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-50 mb-6 border border-blue-100">
        <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
        v2.0 is now live
      </div>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-lato text-gray-900 tracking-tight leading-tight mb-6 max-w-3xl">
        Scale your operations with <span className="text-blue-600">intelligent automation</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl font-sans leading-relaxed">
        LusoJack provides the infrastructure you need to streamline workflows, reduce manual tasks, and accelerate your team's output without compromising quality.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <Link href="#demo" className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 text-lg px-8 py-4 rounded-lg font-bold transition-all shadow-sm flex items-center justify-center">
          Book a Demo
        </Link>
      </div>
      <p className="mt-4 text-sm text-gray-500">No credit card required. 14-day free trial.</p>
    </section>
  );
}
