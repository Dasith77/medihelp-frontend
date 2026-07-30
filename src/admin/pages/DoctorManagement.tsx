import { useState } from 'react';
import { UserCog, Edit, Plus, Trash2, Calendar, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { doctors } from '@/data/mockData';
import { Doctor } from '@/types';

interface DoctorSchedule {
  day: string;
  morningStart: string;
  morningEnd: string;
  eveningStart: string;
  eveningEnd: string;
  maxPatientsMorning: number;
  maxPatientsEvening: number;
}

const DoctorManagement = () => {
  const { toast } = useToast();
  const [doctorsList, setDoctorsList] = useState<Doctor[]>(doctors);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    imageUrl: '',
  });
  const [schedules, setSchedules] = useState<Record<string, DoctorSchedule>>({});

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleOpenDialog = (doctor?: Doctor) => {
    if (doctor) {
      setEditingDoctor(doctor);
      setFormData({
        name: doctor.name,
        specialization: doctor.specialization,
        imageUrl: doctor.imageUrl || '',
      });
    } else {
      setEditingDoctor(null);
      setFormData({
        name: '',
        specialization: '',
        imageUrl: '',
      });
    }
    setIsDialogOpen(true);
  };

  const handleSaveDoctor = () => {
    if (!formData.name || !formData.specialization) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    if (editingDoctor) {
      setDoctorsList((prev) =>
        prev.map((d) =>
          d.id === editingDoctor.id
            ? { ...d, ...formData }
            : d
        )
      );
      toast({
        title: 'Doctor updated',
        description: 'Doctor details have been updated',
      });
    } else {
      const newDoctor: Doctor = {
        id: `dr-${Date.now()}`,
        ...formData,
      };
      setDoctorsList((prev) => [...prev, newDoctor]);
      toast({
        title: 'Doctor added',
        description: 'New doctor has been added',
      });
    }
    setIsDialogOpen(false);
  };

  const handleDeleteDoctor = (doctorId: string) => {
    setDoctorsList((prev) => prev.filter((d) => d.id !== doctorId));
    toast({
      title: 'Doctor removed',
      description: 'Doctor has been removed',
    });
  };

  const handleToggleAvailability = (doctorId: string) => {
    // In real app, this would update the database
    toast({
      title: 'Availability updated',
      description: 'Doctor availability has been toggled',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold">Doctor Management</h1>
          <p className="text-muted-foreground">Manage doctor profiles and schedules</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Add Doctor
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</DialogTitle>
              <DialogDescription>
                {editingDoctor ? 'Update doctor details' : 'Add a new doctor to the system'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Dr. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="specialization">Specialization</Label>
                <Input
                  id="specialization"
                  placeholder="General Physician"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="imageUrl">Image URL (Optional)</Label>
                <Input
                  id="imageUrl"
                  placeholder="https://..."
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveDoctor}>Save Doctor</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Doctors List */}
      <div className="grid gap-4 md:grid-cols-2">
        {doctorsList.map((doctor) => (
          <Card key={doctor.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    {doctor.imageUrl ? (
                      <img
                        src={doctor.imageUrl}
                        alt={doctor.name}
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      <span className="font-semibold">
                        {doctor.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                    )}
                  </div>
                  <div>
                    <CardTitle>{doctor.name}</CardTitle>
                    <CardDescription>{doctor.specialization}</CardDescription>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenDialog(doctor)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  {doctorsList.length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteDoctor(doctor.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Availability</span>
                  <Switch
                    defaultChecked
                    onCheckedChange={() => handleToggleAvailability(doctor.id)}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Fixed Schedule</p>
                  <div className="space-y-2 text-sm">
                    {daysOfWeek.map((day) => (
                      <div key={day} className="flex items-center justify-between border rounded p-2">
                        <span className="font-medium">{day}</span>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>9:00 AM - 12:00 PM</span>
                          <span>•</span>
                          <span>3:00 PM - 6:00 PM</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <Button variant="outline" className="w-full" size="sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  Edit Schedule
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DoctorManagement;

