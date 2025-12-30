import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, User, Calendar, Clock, Users, Home, RefreshCw } from 'lucide-react';
import { trackBooking, getBookingByReference } from '../services/api';
import usePolling from '../hooks/usePolling';

function TrackingPage() {
  const [searchParams] = useSearchParams();
  const [reference, setReference] = useState('');
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const token = searchParams.get('token');
  const refParam = searchParams.get('ref');

  const fetchBooking = useCallback(async (searchToken = null, searchRef = null) => {
    setLoading(true);
    setError(null);

    try {
      let data;
      if (searchToken) {
        data = await trackBooking(searchToken);
      } else if (searchRef) {
        const bookingData = await getBookingByReference(searchRef);
        data = await trackBooking(bookingData.secure_token);
      } else {
        throw new Error('Please enter a booking reference');
      }
      setBooking(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Booking not found');
      setBooking(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load from URL params
  useEffect(() => {
    if (token) {
      fetchBooking(token, null);
    } else if (refParam) {
      setReference(refParam);
      fetchBooking(null, refParam);
    }
  }, [token, refParam, fetchBooking]);

  // Auto-refresh every 10 seconds when session is ongoing
  usePolling(
    () => {
      if (booking?.session?.status === 'ongoing' && (token || refParam)) {
        fetchBooking(token, refParam);
      }
    },
    10000,
    booking?.session?.status === 'ongoing'
  );

  const handleSearch = (e) => {
    e.preventDefault();
    if (reference.trim()) {
      fetchBooking(null, reference.trim());
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    return `${hours}:${minutes}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ongoing':
        return 'bg-green-100 text-green-700';
      case 'scheduled':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getQueueStatus = () => {
    if (!booking) return null;

    const myQueueNumbers = booking.patients?.map((p) => p.queue_number).sort((a, b) => a - b) || [];
    const currentQueue = booking.current_queue || 0;
    const minQueue = Math.min(...myQueueNumbers);

    if (booking.session?.status === 'completed') {
      return { text: 'Session Completed', color: 'text-gray-600' };
    }

    if (booking.session?.status === 'scheduled') {
      return { text: 'Session Not Started', color: 'text-blue-600' };
    }

    if (currentQueue >= minQueue) {
      const passedCount = myQueueNumbers.filter((q) => q <= currentQueue).length;
      if (passedCount === myQueueNumbers.length) {
        return { text: 'All patients served', color: 'text-green-600' };
      }
      return { text: "It's your turn!", color: 'text-green-600' };
    }

    const waitCount = minQueue - currentQueue;
    return {
      text: `${waitCount} patient${waitCount !== 1 ? 's' : ''} ahead of you`,
      color: 'text-primary-600',
    };
  };

  const queueStatus = getQueueStatus();

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Form (only show if no booking is loaded) */}
        {!booking && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-4 bg-primary-100 rounded-full mb-4">
              <Search className="w-10 h-10 text-primary-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Track Your Booking</h1>
            <p className="text-gray-500 mb-8">
              Enter your booking reference number to view your appointment status.
            </p>

            <form onSubmit={handleSearch} className="max-w-md mx-auto">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="e.g., BK-XXXXXXXX"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary-500 hover:bg-primary-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50"
                >
                  {loading ? 'Loading...' : 'Track'}
                </button>
              </div>
            </form>

            {error && (
              <div className="mt-4 text-red-500 text-sm">{error}</div>
            )}

            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mt-6"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
          </div>
        )}

        {/* Booking Details */}
        {booking && (
          <>
            {/* Current Queue Display */}
            <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6 text-center">
              <p className="text-sm text-gray-500 mb-2">Current Queue Number</p>
              <div className="text-6xl font-bold text-primary-600 mb-4">
                {booking.current_queue || '-'}
              </div>
              {queueStatus && (
                <p className={`text-lg font-medium ${queueStatus.color}`}>
                  {queueStatus.text}
                </p>
              )}

              {booking.session?.status === 'ongoing' && (
                <div className="flex items-center justify-center space-x-2 mt-4 text-sm text-gray-500">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Auto-refreshing every 10 seconds</span>
                </div>
              )}

              {lastUpdated && (
                <p className="text-xs text-gray-400 mt-2">
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </p>
              )}
            </div>

            {/* Your Queue Numbers */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Queue Numbers</h2>
              <div className="flex flex-wrap gap-3">
                {booking.patients?.map((patient) => {
                  const isPassed = booking.current_queue >= patient.queue_number;
                  const isCurrent = booking.current_queue === patient.queue_number;
                  return (
                    <div
                      key={patient.id}
                      className={`px-4 py-2 rounded-lg border-2 ${
                        isCurrent
                          ? 'bg-green-50 border-green-500 text-green-700'
                          : isPassed
                          ? 'bg-gray-100 border-gray-300 text-gray-500'
                          : 'bg-primary-50 border-primary-500 text-primary-700'
                      }`}
                    >
                      <span className="font-bold">#{patient.queue_number}</span>
                      <span className="text-sm ml-2">{patient.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Session Details */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Session Details</h2>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(booking.session?.status)}`}>
                  {booking.session?.status?.charAt(0).toUpperCase() + booking.session?.status?.slice(1)}
                </span>
              </div>

              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-primary-50 rounded-full">
                  <User className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{booking.session?.doctor?.name}</h3>
                  <p className="text-sm text-primary-600">{booking.session?.doctor?.specialization}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="w-4 h-4 text-primary-500" />
                  <span>{formatDate(booking.session?.date)}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="w-4 h-4 text-primary-500" />
                  <span>
                    {formatTime(booking.session?.start_time)} - {formatTime(booking.session?.end_time)}
                  </span>
                </div>
              </div>
            </div>

            {/* Booking Reference */}
            <div className="bg-gray-100 rounded-lg p-4 text-center mb-6">
              <p className="text-sm text-gray-500">Booking Reference</p>
              <p className="font-bold text-gray-900">{booking.booking_reference}</p>
            </div>

            {/* Actions */}
            <div className="flex space-x-4">
              <button
                onClick={() => fetchBooking(token, refParam || reference)}
                className="flex-1 flex items-center justify-center space-x-2 border-2 border-primary-500 text-primary-500 hover:bg-primary-50 font-medium py-3 px-6 rounded-lg transition-colors duration-200"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Refresh</span>
              </button>
              <Link
                to="/"
                className="flex-1 text-center bg-primary-500 hover:bg-primary-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Book New
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default TrackingPage;
