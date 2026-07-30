import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import {
  Calendar,
  Users,
  ClipboardCheck,
  Clock,
  TrendingUp,
  CheckCircle2,
  XCircle,
  PlayCircle,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { doctors, sessions, getBookings, queueStatuses } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

const Dashboard = () => {
  const { toast } = useToast();
  const [currentQueue, setCurrentQueue] = useState(0);
  const [doctorStatus, setDoctorStatus] = useState<Record<string, boolean>>({
    'dr-1': false,
    'dr-2': false,
  });
  const [sessionStatus, setSessionStatus] = useState<Record<string, 'not-started' | 'in-progress' | 'ended'>>({
    'session-1': 'in-progress',
    'session-2': 'not-started',
  });

  const today = format(new Date(), 'yyyy-MM-dd');
  const todaySessions = sessions.filter((s) => s.date === today);
  const todayBookings = getBookings().filter((b) => b.date === today);
  const totalBookings = todayBookings.length;
  const waitingPatients = todayBookings.filter((b) => b.status === 'confirmed').length;
  const servedPatients = todayBookings.filter((b) => b.status === 'completed').length;

  const handleMarkArrived = (doctorId: string) => {
    setDoctorStatus((prev) => ({
      ...prev,
      [doctorId]: !prev[doctorId],
    }));
    toast({
      title: 'Status updated',
      description: `Doctor ${doctors.find((d) => d.id === doctorId)?.name} marked as ${doctorStatus[doctorId] ? 'not arrived' : 'arrived'}`,
    });
  };

  const handleStartSession = (sessionId: string) => {
    setSessionStatus((prev) => ({
      ...prev,
      [sessionId]: 'in-progress',
    }));
    toast({
      title: 'Session started',
      description: 'Queue updates are now live',
    });
  };

  const handleEndSession = (sessionId: string) => {
    setSessionStatus((prev) => ({
      ...prev,
      [sessionId]: 'ended',
    }));
    toast({
      title: 'Session ended',
      description: 'Session has been completed',
    });
  };

  const handleNextPatient = () => {
    setCurrentQueue((prev) => prev + 1);
    toast({
      title: 'Queue updated',
      description: `Now serving queue number ${currentQueue + 1}`,
    });
  };

  const handleUpdateQueue = (value: number) => {
    setCurrentQueue(value);
    toast({
      title: 'Queue updated',
      description: `Current queue number set to ${value}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-heading text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-muted-foreground">Today's summary and quick actions</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBookings}</div>
            <p className="text-xs text-muted-foreground">Today's appointments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Waiting</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{waitingPatients}</div>
            <p className="text-xs text-muted-foreground">Patients in queue</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Served</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{servedPatients}</div>
            <p className="text-xs text-muted-foreground">Completed today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Queue</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{currentQueue || '--'}</div>
            <p className="text-xs text-muted-foreground">Now serving</p>
          </CardContent>
        </Card>
      </div>

      {/* Current Queue Control */}
      <Card>
        <CardHeader>
          <CardTitle>Current Queue Number</CardTitle>
          <CardDescription>Update the queue number being served</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="text-5xl font-bold text-primary mb-2">{currentQueue || '--'}</div>
              <p className="text-sm text-muted-foreground">Currently serving</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleNextPatient} size="lg">
                Next Patient
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const value = prompt('Enter queue number:');
                  if (value) handleUpdateQueue(parseInt(value) || 0);
                }}
                size="lg"
              >
                Set Manually
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Doctor Status */}
      <Card>
        <CardHeader>
          <CardTitle>Doctor Status</CardTitle>
          <CardDescription>Mark doctors as arrived</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                    <span className="font-semibold">
                      {doctor.name.split(' ').map((n) => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{doctor.name}</p>
                    <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                  </div>
                </div>
                <Button
                  variant={doctorStatus[doctor.id] ? 'default' : 'outline'}
                  onClick={() => handleMarkArrived(doctor.id)}
                  size="sm"
                >
                  {doctorStatus[doctor.id] ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Arrived
                    </>
                  ) : (
                    <>
                      <XCircle className="mr-2 h-4 w-4" />
                      Not Arrived
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Today's Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Sessions</CardTitle>
          <CardDescription>Manage active sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {todaySessions.map((session) => {
              const doctor = doctors.find((d) => d.id === session.doctorId);
              const status = sessionStatus[session.id] || 'not-started';
              return (
                <div
                  key={session.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-semibold">{doctor?.name}</p>
                      <Badge
                        variant={
                          status === 'in-progress'
                            ? 'default'
                            : status === 'ended'
                            ? 'secondary'
                            : 'outline'
                        }
                      >
                        {status === 'in-progress'
                          ? 'In Progress'
                          : status === 'ended'
                          ? 'Ended'
                          : 'Not Started'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {session.startTime} - {session.endTime} • {session.bookedCount}/{session.maxPatients} booked
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {status === 'not-started' && (
                      <Button
                        onClick={() => handleStartSession(session.id)}
                        size="sm"
                      >
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Start Session
                      </Button>
                    )}
                    {status === 'in-progress' && (
                      <Button
                        variant="destructive"
                        onClick={() => handleEndSession(session.id)}
                        size="sm"
                      >
                        End Session
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;

