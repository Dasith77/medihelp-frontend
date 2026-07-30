import { Doctor } from '@/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { User } from 'lucide-react';

interface DoctorSelectProps {
  doctors: Doctor[];
  value: string;
  onChange: (value: string) => void;
}

const DoctorSelect = ({ doctors, value, onChange }: DoctorSelectProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-12 bg-card">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-muted-foreground" />
          <SelectValue placeholder="Select Doctor" />
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="any">Any Doctor</SelectItem>
        {doctors.map((doctor) => (
          <SelectItem key={doctor.id} value={doctor.id}>
            <div className="flex flex-col items-start">
              <span>{doctor.name}</span>
              <span className="text-xs text-muted-foreground">{doctor.specialization}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default DoctorSelect;
