import { Stethoscope } from 'lucide-react';
import SearchForm from './SearchForm';

function HeroSection() {
  return (
    <div className="relative bg-gradient-to-br from-primary-400 via-primary-500 to-primary-700 min-h-[600px] flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center p-4 bg-white/20 rounded-2xl mb-6">
            <Stethoscope className="w-10 h-10 text-white" />
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Channel Your Doctor Online
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Book appointments with our experienced doctors. Quick, easy, and hassle-free.
          </p>

          {/* Search Form */}
          <SearchForm />
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
