import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Calendar, Clock, ChevronRight, RefreshCw } from 'lucide-react';
import { getSession, getSessionQueues, updateQueue, endSession } from '../services/api';

function LiveQueuePage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [queues, setQueues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [jumpNumber, setJumpNumber] = useState('');

  const fetchData = useCallback(async () => {
    try {
      const [sessionData, queuesData] = await Promise.all([
        getSession(sessionId),
        getSessionQueues(sessionId),
      ]);
      setSession(sessionData);
      setQueues(queuesData);
    } catch (err) {
      console.error('Failed to fetch session:', err);
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    fetchData();

    // Auto-refresh every 5 seconds
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleNext = async () => {
    setUpdating(true);
    try {
      await updateQueue(sessionId, 'next');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to update queue');
    } finally {
      setUpdating(false);
    }
  };

  const handleJump = async () => {
    if (!jumpNumber) return;

    setUpdating(true);
    try {
      await updateQueue(sessionId, 'set', parseInt(jumpNumber));
      setJumpNumber('');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to update queue');
    } finally {
      setUpdating(false);
    }
  };

  const handleEnd = async () => {
    if (!confirm('Are you sure you want to end this session?')) return;

    try {
      await endSession(sessionId);
      navigate('/sessions');
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to end session');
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">Session not found</p>
        <button
          onClick={() => navigate('/sessions')}
          className="text-primary-500 hover:text-primary-600"
        >
          Back to sessions
        </button>
      </div>
    );
  }

  if (session.status !== 'ongoing') {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">This session is not currently active</p>
        <button
          onClick={() => navigate('/sessions')}
          className="text-primary-500 hover:text-primary-600"
        >
          Back to sessions
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Back Button */}
      <button
        onClick={() => navigate('/sessions')}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Sessions</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Queue Display */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Queue */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <p className="text-gray-500 mb-2">Current Queue Number</p>
            <div className="text-8xl font-bold text-primary-600 mb-4">
              {session.current_queue || 0}
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Auto-refreshing every 5 seconds</span>
            </div>
          </div>

          {/* Queue Controls */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Queue Controls</h3>

            <div className="flex flex-wrap gap-4">
              {/* Next Button */}
              <button
                onClick={handleNext}
                disabled={updating || session.current_queue >= session.max_patients}
                className="flex-1 flex items-center justify-center space-x-2 bg-primary-500 hover:bg-primary-600 disabled:bg-gray-300 text-white font-medium py-4 px-6 rounded-lg transition-colors"
              >
                <span>Next Patient</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Jump to Queue */}
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={jumpNumber}
                  onChange={(e) => setJumpNumber(e.target.value)}
                  placeholder="Queue #"
                  min="1"
                  max={session.max_patients}
                  className="w-24 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  onClick={handleJump}
                  disabled={updating || !jumpNumber}
                  className="bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors"
                >
                  Jump
                </button>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                <span>Progress</span>
                <span>{session.current_queue || 0} / {session.max_patients}</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all duration-300"
                  style={{ width: `${((session.current_queue || 0) / session.max_patients) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* End Session */}
          <button
            onClick={handleEnd}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
          >
            End Session
          </button>
        </div>

        {/* Sidebar - Session Info & Queue List */}
        <div className="space-y-6">
          {/* Session Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Info</h3>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <User className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{session.doctor?.name}</p>
                  <p className="text-sm text-gray-500">{session.doctor?.specialization}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-900">{formatDate(session.date)}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <Clock className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-900">
                    {formatTime(session.start_time)} - {formatTime(session.end_time)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Queue Slots */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Queue Slots</h3>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {queues.map((slot) => {
                const isCurrent = session.current_queue === slot.queue_number;
                const isPassed = session.current_queue > slot.queue_number;

                return (
                  <div
                    key={slot.queue_number}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      isCurrent
                        ? 'bg-green-50 border-2 border-green-500'
                        : isPassed
                        ? 'bg-gray-50 opacity-50'
                        : slot.is_booked
                        ? 'bg-primary-50'
                        : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`font-bold ${
                        isCurrent ? 'text-green-600' : 'text-gray-700'
                      }`}>
                        #{slot.queue_number}
                      </span>
                      <span className="text-sm text-gray-500">
                        ~{formatTime(slot.estimated_time)}
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      isCurrent
                        ? 'bg-green-100 text-green-700'
                        : isPassed
                        ? 'bg-gray-200 text-gray-500'
                        : slot.is_booked
                        ? 'bg-primary-100 text-primary-700'
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {isCurrent ? 'Current' : isPassed ? 'Done' : slot.is_booked ? 'Booked' : 'Empty'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveQueuePage;
