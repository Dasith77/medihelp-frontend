import HeroSection from '../components/home/HeroSection';
import TrackBookingCard from '../components/home/TrackBookingCard';
import FeaturesSection from '../components/home/FeaturesSection';

function HomePage() {
  return (
    <div>
      <HeroSection />

      {/* Track Booking Section - Overlapping */}
      <div className="-mt-8 relative z-10 px-4">
        <TrackBookingCard />
      </div>

      <FeaturesSection />
    </div>
  );
}

export default HomePage;
