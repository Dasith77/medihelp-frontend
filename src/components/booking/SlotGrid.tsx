import { QueueSlot } from '@/types';
import { cn } from '@/lib/utils';
import { Clock, Check } from 'lucide-react';

interface SlotGridProps {
  slots: QueueSlot[];
  selectedSlots: string[];
  onSlotToggle: (slotId: string) => void;
}

const SlotGrid = ({ slots, selectedSlots, onSlotToggle }: SlotGridProps) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {slots.map((slot) => {
        const isSelected = selectedSlots.includes(slot.id);
        const isBooked = slot.isBooked;

        return (
          <button
            key={slot.id}
            onClick={() => !isBooked && onSlotToggle(slot.id)}
            disabled={isBooked}
            className={cn(
              'relative p-4 rounded-lg border-2 transition-all duration-200',
              'flex flex-col items-center justify-center gap-1',
              isBooked && 'bg-muted/50 border-border cursor-not-allowed opacity-50',
              !isBooked && !isSelected && 'bg-card border-border hover:border-primary/50 hover:bg-secondary/50',
              isSelected && 'bg-primary/10 border-primary ring-2 ring-primary/20'
            )}
          >
            {isSelected && (
              <div className="absolute top-1 right-1">
                <Check className="h-4 w-4 text-primary" />
              </div>
            )}
            <span className={cn(
              'font-heading text-xl font-bold',
              isBooked ? 'text-muted-foreground' : isSelected ? 'text-primary' : 'text-foreground'
            )}>
              #{slot.queueNumber}
            </span>
            <div className={cn(
              'flex items-center gap-1 text-xs',
              isBooked ? 'text-muted-foreground' : 'text-muted-foreground'
            )}>
              <Clock className="h-3 w-3" />
              <span>~{slot.approximateTime}</span>
            </div>
            {isBooked && (
              <span className="text-xs text-muted-foreground mt-1">Booked</span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default SlotGrid;
