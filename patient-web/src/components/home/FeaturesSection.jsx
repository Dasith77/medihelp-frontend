import { Clock, Shield, Heart } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Real-Time Updates',
    description: 'Track your queue status live',
  },
  {
    icon: Shield,
    title: 'Secure Booking',
    description: 'Your data is protected',
  },
  {
    icon: Heart,
    title: 'Family Booking',
    description: 'Book for multiple patients',
  },
];

function FeaturesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl border-2 border-dashed border-gray-200 hover:border-primary-300 transition-colors duration-200"
            >
              <div className="inline-flex items-center justify-center p-4 bg-primary-50 rounded-full mb-4">
                <feature.icon className="w-7 h-7 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
