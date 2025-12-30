import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { searchSessions, getDoctors } from '../services/api';
import SessionCard from '../components/sessions/SessionCard';

function SessionsPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const doctorId = searchParams.get('doctor');
  const date = searchParams.get('date');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [sessionsData, doctorsData] = await Promise.all([
          searchSessions(doctorId ? parseInt(doctorId) : null, date),
          getDoctors('active'),
        ]);
        setSessions(sessionsData);
        setDoctors(doctorsData);
      } catch (err) {
        setError('Failed to load sessions. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [doctorId, date]);

  const selectedDoctor = doctors.find((d) => d.id === parseInt(doctorId));

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Search</span>
        </button>

        {/* Filter Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Available Sessions</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            {date && (
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(date)}</span>
              </div>
            )}
            {selectedDoctor && (
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{selectedDoctor.name}</span>
              </div>
            )}
            {!date && !selectedDoctor && (
              <span>Showing all upcoming sessions</span>
            )}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
            <p className="mt-4 text-gray-500">Loading sessions...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-500">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 text-primary-500 hover:text-primary-600"
            >
              Try again
            </button>
          </div>
        ) : sessions.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-500 mb-4">No sessions found for your search criteria.</p>
            <button
              onClick={() => navigate('/')}
              className="text-primary-500 hover:text-primary-600"
            >
              Modify your search
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-primary-600 mb-4">
              {sessions.length} session{sessions.length !== 1 ? 's' : ''} found
            </p>
            <div className="space-y-4">
              {sessions.map((session) => (
                <SessionCard key={session.id} session={session} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default SessionsPage;
