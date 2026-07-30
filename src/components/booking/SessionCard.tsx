import { Session, Doctor } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SessionCardProps {
  session: Session;
  doctor: Doctor;
  onSelect: () => void;
}

const SessionCard = ({ session, doctor, onSelect }: SessionCardProps) => {
  const remainingSlots = session.maxPatients - session.bookedCount;

  const statusConfig = {
    available: {
      label: 'Available',
      className: 'bg-success/10 text-success border-success/20',
    },
    'few-slots': {
      label: 'Few Slots Left',
      className: 'bg-warning/10 text-warning border-warning/20',
    },
    'fully-booked': {
      label: 'Fully Booked',
      className: 'bg-destructive/10 text-destructive border-destructive/20',
    },
  };

  const status = statusConfig[session.status];

  return (
    <Card className={cn(
      'card-shadow transition-all duration-300 hover:card-shadow-hover',
      session.status === 'fully-booked' && 'opacity-60'
    )}>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
              <User className="h-7 w-7 text-secondary-foreground" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-semibold text-lg text-foreground">
                {doctor.name}
              </h3>
              <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{session.startTime} - {session.endTime}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{remainingSlots} slots left</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <Badge variant="outline" className={cn('font-medium', status.className)}>
              {status.label}
            </Badge>
            <Button
              onClick={onSelect}
              disabled={session.status === 'fully-booked'}
              className="w-full sm:w-auto"
            >
              {session.status === 'fully-booked' ? 'Not Available' : 'Select Session'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SessionCard;
