import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar, Clock, Users, Plus, Edit, Trash2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { doctors, sessions } from '@/data/mockData';
import { Session } from '@/types';

const SessionManagement = () => {
  const { toast } = useToast();
  const [sessionsList, setSessionsList] = useState<Session[]>(sessions);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSession, setEditingSession] = useState<Session | null>(null);
  const [formData, setFormData] = useState({
    doctorId: '',
    date: format(new Date(), 'yyyy-MM-dd'),
    startTime: '09:00',
    endTime: '12:00',
    maxPatients: 12,
  });

  const handleOpenDialog = (session?: Session) => {
    if (session) {
      setEditingSession(session);
      setFormData({
        doctorId: session.doctorId,
        date: session.date,
        startTime: session.startTime,
        endTime: session.endTime,
        maxPatients: session.maxPatients,
      });
    } else {
      setEditingSession(null);
      setFormData({
        doctorId: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        startTime: '09:00',
        endTime: '12:00',
        maxPatients: 12,
      });
    }
    setIsDialogOpen(true);
  };

  const handleSaveSession = () => {
    if (!formData.doctorId) {
      toast({
        title: 'Error',
        description: 'Please select a doctor',
        variant: 'destructive',
      });
      return;
    }

    if (editingSession) {
      // Update existing session
      setSessionsList((prev) =>
        prev.map((s) =>
          s.id === editingSession.id
            ? {
                ...s,
                ...formData,
                bookedCount: s.bookedCount, // Preserve booked count
                status: s.status, // Preserve status
              }
            : s
        )
      );
      toast({
        title: 'Session updated',
        description: 'Session details have been updated',
      });
    } else {
      // Create new session
      const newSession: Session = {
        id: `session-${Date.now()}`,
        ...formData,
        bookedCount: 0,
        status: 'available',
      };
      setSessionsList((prev) => [...prev, newSession]);
      toast({
        title: 'Session created',
        description: 'New session has been added',
      });
    }
    setIsDialogOpen(false);
  };

  const handleDeleteSession = (sessionId: string) => {
    setSessionsList((prev) => prev.filter((s) => s.id !== sessionId));
    toast({
      title: 'Session deleted',
      description: 'Session has been removed',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold">Session Management</h1>
          <p className="text-muted-foreground">Manage doctor schedules and time slots</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              New Session
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingSession ? 'Edit Session' : 'Create New Session'}</DialogTitle>
              <DialogDescription>
                {editingSession ? 'Update session details' : 'Add a new doctor session'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="doctor">Doctor</Label>
                <Select
                  value={formData.doctorId}
                  onValueChange={(value) => setFormData({ ...formData, doctorId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialization}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="endTime">End Time</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="maxPatients">Max Patients</Label>
                <Input
                  id="maxPatients"
                  type="number"
                  min="1"
                  value={formData.maxPatients}
                  onChange={(e) =>
                    setFormData({ ...formData, maxPatients: parseInt(e.target.value) || 0 })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveSession}>Save Session</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Sessions List */}
      <div className="grid gap-4">
        {sessionsList.map((session) => {
          const doctor = doctors.find((d) => d.id === session.doctorId);
          return (
            <Card key={session.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {doctor?.name}
                      <Badge
                        variant={
                          session.status === 'available'
                            ? 'default'
                            : session.status === 'few-slots'
                            ? 'secondary'
                            : 'outline'
                        }
                      >
                        {session.status === 'available'
                          ? 'Available'
                          : session.status === 'few-slots'
                          ? 'Few Slots'
                          : 'Fully Booked'}
                      </Badge>
                    </CardTitle>
                    <CardDescription>{doctor?.specialization}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenDialog(session)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteSession(session.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{format(new Date(session.date), 'PPP')}</p>
                      <p className="text-xs text-muted-foreground">Date</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">
                        {session.startTime} - {session.endTime}
                      </p>
                      <p className="text-xs text-muted-foreground">Time</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">
                        {session.bookedCount}/{session.maxPatients}
                      </p>
                      <p className="text-xs text-muted-foreground">Booked / Max</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default SessionManagement;

