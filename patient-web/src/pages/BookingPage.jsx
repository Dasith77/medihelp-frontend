import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Calendar, Clock, ShoppingCart } from 'lucide-react';
import { getSession, getSessionQueues } from '../services/api';
import SlotGrid from '../components/booking/SlotGrid';

function BookingPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [sessionData, slotsData] = await Promise.all([
          getSession(sessionId),
          getSessionQueues(sessionId),
        ]);
        setSession(sessionData);
        setSlots(slotsData);
      } catch (err) {
        setError('Failed to load session details. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [sessionId]);

  const handleSlotToggle = (queueNumber) => {
    setSelectedSlots((prev) =>
      prev.includes(queueNumber)
        ? prev.filter((n) => n !== queueNumber)
        : [...prev, queueNumber]
    );
  };

  const handleProceed = () => {
    if (selectedSlots.length === 0) return;

    // Store selected data in sessionStorage
    sessionStorage.setItem('bookingData', JSON.stringify({
      sessionId: session.id,
      session,
      selectedSlots: selectedSlots.sort((a, b) => a - b),
    }));

    navigate('/checkout');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    return `${hours}:${minutes}`;
  };

  const availableCount = slots.filter((s) => !s.is_booked).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading session...</p>
        </div>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error || 'Session not found'}</p>
          <button
            onClick={() => navigate('/sessions')}
            className="text-primary-500 hover:text-primary-600"
          >
            Back to sessions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/sessions')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Sessions</span>
        </button>

        {/* Session Info Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-primary-50 rounded-full">
                <User className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {session.doctor?.name}
                </h2>
                <p className="text-primary-600">{session.doctor?.specialization}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                <Calendar className="w-4 h-4 text-primary-500" />
                <span>{formatDate(session.date)}</span>
              </div>
              <div className="flex items-center space-x-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                <Clock className="w-4 h-4 text-primary-500" />
                <span>{formatTime(session.start_time)} - {formatTime(session.end_time)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Slot Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Select Your Time Slots
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            {availableCount} slots available • Select one or more for family booking
          </p>

          <SlotGrid
            slots={slots}
            selectedSlots={selectedSlots}
            onSlotToggle={handleSlotToggle}
          />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ShoppingCart className="w-5 h-5 text-primary-600" />
            <div>
              <span className="font-medium text-gray-900">
                {selectedSlots.length} slot{selectedSlots.length !== 1 ? 's' : ''} selected
              </span>
              {selectedSlots.length > 0 && (
                <span className="text-sm text-gray-500 ml-2">
                  Queue: #{selectedSlots.sort((a, b) => a - b).join(', #')}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={handleProceed}
            disabled={selectedSlots.length === 0}
            className={`
              px-8 py-3 rounded-lg font-medium transition-colors duration-200
              ${selectedSlots.length > 0
                ? 'bg-primary-500 hover:bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;
