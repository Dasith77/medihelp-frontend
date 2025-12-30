import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Calendar, Clock, Trash2, Plus, Mail } from 'lucide-react';
import { createBooking } from '../services/api';

function CheckoutPage() {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [email, setEmail] = useState('');
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('bookingData');
    if (!stored) {
      navigate('/');
      return;
    }

    const data = JSON.parse(stored);
    setBookingData(data);

    // Initialize patient forms for each selected slot
    setPatients(
      data.selectedSlots.map((queueNumber) => ({
        queue_number: queueNumber,
        name: '',
        age: '',
        phone: '',
      }))
    );
  }, [navigate]);

  const handlePatientChange = (index, field, value) => {
    setPatients((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validate
      if (!email.trim()) {
        throw new Error('Please enter your email address');
      }

      for (const patient of patients) {
        if (!patient.name.trim()) {
          throw new Error(`Please enter name for queue #${patient.queue_number}`);
        }
        if (!patient.age || patient.age < 1 || patient.age > 150) {
          throw new Error(`Please enter valid age for ${patient.name}`);
        }
        if (!patient.phone.trim()) {
          throw new Error(`Please enter phone for ${patient.name}`);
        }
      }

      const response = await createBooking({
        email: email.trim(),
        session_id: bookingData.sessionId,
        patients: patients.map((p) => ({
          name: p.name.trim(),
          age: parseInt(p.age),
          phone: p.phone.trim(),
          queue_number: p.queue_number,
        })),
      });

      // Store confirmation data
      sessionStorage.setItem('confirmationData', JSON.stringify({
        booking: response,
        session: bookingData.session,
      }));

      // Clear booking data
      sessionStorage.removeItem('bookingData');

      navigate('/confirmation');
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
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

  if (!bookingData) {
    return null;
  }

  const { session } = bookingData;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Booking</h1>

        {/* Session Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Session Details</h2>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-primary-50 rounded-full">
              <User className="w-6 h-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-900">{session.doctor?.name}</h3>
              <p className="text-sm text-primary-600">{session.doctor?.specialization}</p>
            </div>
            <div className="text-right text-sm">
              <div className="flex items-center space-x-2 text-gray-500 mb-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(session.date)}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500">
                <Clock className="w-4 h-4" />
                <span>{formatTime(session.start_time)} - {formatTime(session.end_time)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Booking confirmation will be sent to this email
              </p>
            </div>
          </div>

          {/* Patient Forms */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Patient Information ({patients.length} patient{patients.length !== 1 ? 's' : ''})
            </h2>

            <div className="space-y-6">
              {patients.map((patient, index) => (
                <div key={patient.queue_number} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
                      Queue #{patient.queue_number}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={patient.name}
                        onChange={(e) => handlePatientChange(index, 'name', e.target.value)}
                        placeholder="Patient name"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Age
                      </label>
                      <input
                        type="number"
                        value={patient.age}
                        onChange={(e) => handlePatientChange(index, 'age', e.target.value)}
                        placeholder="Age"
                        min="1"
                        max="150"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={patient.phone}
                        onChange={(e) => handlePatientChange(index, 'phone', e.target.value)}
                        placeholder="+94 XX XXX XXXX"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`
              w-full py-4 rounded-lg font-medium text-white transition-colors duration-200
              ${loading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-primary-500 hover:bg-primary-600'
              }
            `}
          >
            {loading ? 'Processing...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CheckoutPage;
