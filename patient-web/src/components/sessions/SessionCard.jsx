import { useNavigate } from 'react-router-dom';
import { User, Clock, Users } from 'lucide-react';

function SessionCard({ session }) {
  const navigate = useNavigate();

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  // Calculate available slots (this would ideally come from the API)
  const availableSlots = session.max_patients;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          {/* Doctor Avatar */}
          <div className="p-3 bg-primary-50 rounded-full">
            <User className="w-6 h-6 text-primary-600" />
          </div>

          {/* Doctor Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {session.doctor?.name || 'Doctor'}
            </h3>
            <p className="text-primary-600 text-sm mb-2">
              {session.doctor?.specialization || 'General'}
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{formatTime(session.start_time)} - {formatTime(session.end_time)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{availableSlots} slots left</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="text-right">
          <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-xs font-medium rounded-full mb-3">
            Available
          </span>
          <button
            onClick={() => navigate(`/booking/${session.id}`)}
            className="block w-full bg-primary-500 hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Select Session
          </button>
        </div>
      </div>
    </div>
  );
}

export default SessionCard;
