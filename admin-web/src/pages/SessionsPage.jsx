import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Play, Square, Eye, Calendar } from 'lucide-react';
import {
  getDoctors,
  searchSessions,
  createSession,
  updateSession,
  deleteSession,
  startSession,
  endSession,
} from '../services/api';
import Modal from '../components/common/Modal';

function SessionsPage() {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState('');
  const [filterDoctor, setFilterDoctor] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [formData, setFormData] = useState({
    doctor_id: '',
    date: '',
    start_time: '',
    end_time: '',
    max_patients: 20,
    avg_minutes_per_patient: 10,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [doctorsData, sessionsData] = await Promise.all([
        getDoctors('active'),
        searchSessions(
          filterDoctor ? parseInt(filterDoctor) : null,
          filterDate || null
        ),
      ]);
      setDoctors(doctorsData);
      setSessions(sessionsData);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filterDate, filterDoctor]);

  const openModal = (session = null) => {
    if (session) {
      setEditingSession(session);
      setFormData({
        doctor_id: session.doctor_id,
        date: session.date,
        start_time: session.start_time,
        end_time: session.end_time,
        max_patients: session.max_patients,
        avg_minutes_per_patient: session.avg_minutes_per_patient,
      });
    } else {
      setEditingSession(null);
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        doctor_id: doctors[0]?.id || '',
        date: today,
        start_time: '09:00',
        end_time: '12:00',
        max_patients: 20,
        avg_minutes_per_patient: 10,
      });
    }
    setError(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingSession(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const data = {
        ...formData,
        doctor_id: parseInt(formData.doctor_id),
        max_patients: parseInt(formData.max_patients),
        avg_minutes_per_patient: parseInt(formData.avg_minutes_per_patient),
      };

      if (editingSession) {
        await updateSession(editingSession.id, data);
      } else {
        await createSession(data);
      }
      closeModal();
      fetchData();
    } catch (err) {
      setError(err.response?.data?.detail || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (session) => {
    if (!confirm('Are you sure you want to delete this session?')) return;

    try {
      await deleteSession(session.id);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to delete session');
    }
  };

  const handleStart = async (session) => {
    try {
      await startSession(session.id);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to start session');
    }
  };

  const handleEnd = async (session) => {
    if (!confirm('Are you sure you want to end this session?')) return;

    try {
      await endSession(session.id);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to end session');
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

  const getStatusBadge = (status) => {
    const styles = {
      scheduled: 'bg-blue-100 text-blue-700',
      ongoing: 'bg-green-100 text-green-700',
      completed: 'bg-gray-100 text-gray-700',
      cancelled: 'bg-red-100 text-red-700',
    };
    return styles[status] || styles.scheduled;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <select
            value={filterDoctor}
            onChange={(e) => setFilterDoctor(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Doctors</option>
            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name}
              </option>
            ))}
          </select>
          {(filterDate || filterDoctor) && (
            <button
              onClick={() => {
                setFilterDate('');
                setFilterDoctor('');
              }}
              className="text-sm text-primary-600 hover:text-primary-700"
            >
              Clear filters
            </button>
          )}
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Create Session</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Doctor</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Date</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Time</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Queue</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sessions.map((session) => (
              <tr key={session.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900">{session.doctor?.name}</p>
                    <p className="text-sm text-gray-500">{session.doctor?.specialization}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{formatDate(session.date)}</td>
                <td className="px-6 py-4 text-gray-600">
                  {formatTime(session.start_time)} - {formatTime(session.end_time)}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusBadge(session.status)}`}>
                    {session.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {session.current_queue || 0} / {session.max_patients}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end space-x-2">
                    {session.status === 'scheduled' && (
                      <>
                        <button
                          onClick={() => handleStart(session)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Start Session"
                        >
                          <Play className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openModal(session)}
                          className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    {session.status === 'ongoing' && (
                      <>
                        <button
                          onClick={() => navigate(`/sessions/${session.id}/queue`)}
                          className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                          title="View Queue"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEnd(session)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="End Session"
                        >
                          <Square className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleDelete(session)}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {sessions.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No sessions found. Create your first session!
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editingSession ? 'Edit Session' : 'Create New Session'}
        size="lg"
      >
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Doctor</label>
              <select
                value={formData.doctor_id}
                onChange={(e) => setFormData({ ...formData, doctor_id: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Select a doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} - {doctor.specialization}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                <input
                  type="time"
                  value={formData.start_time}
                  onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                <input
                  type="time"
                  value={formData.end_time}
                  onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Patients</label>
              <input
                type="number"
                value={formData.max_patients}
                onChange={(e) => setFormData({ ...formData, max_patients: e.target.value })}
                min="1"
                max="100"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Avg. Minutes per Patient</label>
              <input
                type="number"
                value={formData.avg_minutes_per_patient}
                onChange={(e) => setFormData({ ...formData, avg_minutes_per_patient: e.target.value })}
                min="1"
                max="60"
                className="input-field"
                required
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary"
            >
              {submitting ? 'Saving...' : editingSession ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default SessionsPage;
