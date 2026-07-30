import { Patient } from '@/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User } from 'lucide-react';

interface PatientFormProps {
  index: number;
  queueNumber: number;
  approximateTime: string;
  patient: Patient;
  onChange: (patient: Patient) => void;
  errors?: Record<string, string>;
}

const PatientForm = ({ index, queueNumber, approximateTime, patient, onChange, errors }: PatientFormProps) => {
  const updateField = (field: keyof Patient, value: string | number) => {
    onChange({ ...patient, [field]: value });
  };

  return (
    <Card className="card-shadow">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-lg">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div>
            <span className="font-heading">Patient {index + 1}</span>
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              Queue #{queueNumber} • ~{approximateTime}
            </span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={`name-${index}`}>Full Name *</Label>
            <Input
              id={`name-${index}`}
              placeholder="Enter patient name"
              value={patient.name}
              onChange={(e) => updateField('name', e.target.value)}
              className={errors?.name ? 'border-destructive' : ''}
            />
            {errors?.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`phone-${index}`}>Phone Number *</Label>
            <Input
              id={`phone-${index}`}
              type="tel"
              placeholder="07X XXX XXXX"
              value={patient.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className={errors?.phone ? 'border-destructive' : ''}
            />
            {errors?.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`email-${index}`}>Email Address *</Label>
            <Input
              id={`email-${index}`}
              type="email"
              placeholder="patient@example.com"
              value={patient.email}
              onChange={(e) => updateField('email', e.target.value)}
              className={errors?.email ? 'border-destructive' : ''}
            />
            {errors?.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`age-${index}`}>Age (Optional)</Label>
            <Input
              id={`age-${index}`}
              type="number"
              placeholder="Age"
              value={patient.age || ''}
              onChange={(e) => updateField('age', e.target.value ? parseInt(e.target.value) : undefined)}
              min={0}
              max={150}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PatientForm;
