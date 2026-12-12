import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-[#F5F2EC] text-[#111111] min-h-[75vh] pt-36 pb-24 flex items-center">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 w-full">
        <div className="max-w-2xl space-y-6">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
            404 · Page Not Found
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#111111] text-balance">
            The residence or page you requested could not be found.
          </h1>
          <p className="text-base text-[#111111]/75 leading-relaxed">
            The listing mandate may have been updated or the address may be incorrect. Explore our
            curated Janakpuri property portfolio or return to the homepage.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/properties"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors whitespace-nowrap"
            >
              Explore Properties
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium border border-[#111111]/25 text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
