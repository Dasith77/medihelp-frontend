import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle, User, Calendar, Clock, Copy, Check } from 'lucide-react';

function ConfirmationPage() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('confirmationData');
    if (!stored) {
      navigate('/');
      return;
    }
    setData(JSON.parse(stored));
  }, [navigate]);

  const copyReference = () => {
    if (data?.booking?.booking_reference) {
      navigator.clipboard.writeText(data.booking.booking_reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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

  if (!data) return null;

  const { booking, session } = data;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-4 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-500">
            A confirmation email has been sent to {booking.email}
          </p>
        </div>

        {/* Booking Reference */}
        <div className="bg-primary-50 rounded-xl p-6 mb-6 text-center">
          <p className="text-sm text-primary-600 mb-2">Your Booking Reference</p>
          <div className="flex items-center justify-center space-x-3">
            <span className="text-2xl font-bold text-primary-700">
              {booking.booking_reference}
            </span>
            <button
              onClick={copyReference}
              className="p-2 hover:bg-primary-100 rounded-lg transition-colors"
              title="Copy reference"
            >
              {copied ? (
                <Check className="w-5 h-5 text-green-500" />
              ) : (
                <Copy className="w-5 h-5 text-primary-600" />
              )}
            </button>
          </div>
        </div>

        {/* Session Details */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Appointment Details</h2>

          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-primary-50 rounded-full">
              <User className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">{session.doctor?.name}</h3>
              <p className="text-sm text-primary-600">{session.doctor?.specialization}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2 text-gray-600">
              <Calendar className="w-4 h-4 text-primary-500" />
              <span>{formatDate(session.date)}</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Clock className="w-4 h-4 text-primary-500" />
              <span>{formatTime(session.start_time)} - {formatTime(session.end_time)}</span>
            </div>
          </div>
        </div>

        {/* Patient List */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Registered Patients</h2>

          <div className="space-y-3">
            {booking.patients?.map((patient) => (
              <div
                key={patient.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">{patient.name}</p>
                  <p className="text-sm text-gray-500">
                    Age: {patient.age} • {patient.phone}
                  </p>
                </div>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
                  Queue #{patient.queue_number}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Link
            to={`/track?token=${booking.secure_token}`}
            className="block w-full text-center bg-primary-500 hover:bg-primary-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Track Your Queue
          </Link>
          <Link
            to="/"
            className="block w-full text-center border-2 border-primary-500 text-primary-500 hover:bg-primary-50 font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Book Another Appointment
          </Link>
        </div>

        {/* Note */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Please arrive 10 minutes before your estimated time.
        </p>
      </div>
    </div>
  );
}

export default ConfirmationPage;
