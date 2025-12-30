import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';

function TrackBookingCard() {
  const navigate = useNavigate();
  const [reference, setReference] = useState('');

  const handleTrack = (e) => {
    e.preventDefault();
    if (reference.trim()) {
      navigate(`/track?ref=${reference.trim()}`);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-2xl mx-auto">
      <div className="flex items-start space-x-4">
        <div className="p-3 bg-primary-100 rounded-lg">
          <ClipboardList className="w-6 h-6 text-primary-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Track Your Booking</h3>
          <p className="text-sm text-gray-500 mb-4">Enter your booking reference</p>

          <form onSubmit={handleTrack} className="flex space-x-3">
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="e.g., BK-XXXXXXXX"
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="bg-primary-500 hover:bg-primary-600 text-white font-medium py-2.5 px-6 rounded-lg transition-colors duration-200"
            >
              Track
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TrackBookingCard;
