import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, PlayCircle, Plus } from 'lucide-react';
import { getDoctors, searchSessions } from '../services/api';

function DashboardPage() {
  const [stats, setStats] = useState({
    totalDoctors: 0,
    todaySessions: 0,
    ongoingSessions: 0,
  });
  const [todaySessions, setTodaySessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];
        const [doctors, sessions] = await Promise.all([
          getDoctors(),
          searchSessions(null, today),
        ]);

        setStats({
          totalDoctors: doctors.length,
          todaySessions: sessions.length,
          ongoingSessions: sessions.filter((s) => s.status === 'ongoing').length,
        });
        setTodaySessions(sessions);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    return `${hours}:${minutes}`;
  };

  const statCards = [
    {
      label: 'Total Doctors',
      value: stats.totalDoctors,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      label: "Today's Sessions",
      value: stats.todaySessions,
      icon: Calendar,
      color: 'bg-primary-500',
    },
    {
      label: 'Ongoing Sessions',
      value: stats.ongoingSessions,
      icon: PlayCircle,
      color: 'bg-green-500',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 ${stat.color} rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/doctors"
            className="flex items-center space-x-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Add Doctor</span>
          </Link>
          <Link
            to="/sessions"
            className="flex items-center space-x-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Create Session</span>
          </Link>
        </div>
      </div>

      {/* Today's Sessions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Today's Sessions</h2>
        </div>
        {todaySessions.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No sessions scheduled for today
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {todaySessions.map((session) => (
              <div key={session.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-primary-50 rounded-lg">
                    <Users className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{session.doctor?.name}</p>
                    <p className="text-sm text-gray-500">
                      {formatTime(session.start_time)} - {formatTime(session.end_time)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      session.status === 'ongoing'
                        ? 'bg-green-100 text-green-700'
                        : session.status === 'scheduled'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {session.status}
                  </span>
                  {session.status === 'ongoing' && (
                    <Link
                      to={`/sessions/${session.id}/queue`}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      View Queue →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
