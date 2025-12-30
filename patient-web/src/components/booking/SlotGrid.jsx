import { Check } from 'lucide-react';

function SlotGrid({ slots, selectedSlots, onSlotToggle }) {
  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    return `~${hours}:${minutes}`;
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {slots.map((slot) => {
        const isSelected = selectedSlots.includes(slot.queue_number);
        const isBooked = slot.is_booked;

        return (
          <button
            key={slot.queue_number}
            onClick={() => !isBooked && onSlotToggle(slot.queue_number)}
            disabled={isBooked}
            className={`
              relative p-4 rounded-lg border-2 transition-all duration-200
              ${isBooked
                ? 'bg-gray-100 border-gray-200 cursor-not-allowed opacity-60'
                : isSelected
                ? 'bg-primary-50 border-primary-500'
                : 'bg-white border-gray-200 hover:border-primary-300'
              }
            `}
          >
            {/* Selection Check */}
            {isSelected && (
              <div className="absolute top-2 right-2">
                <Check className="w-4 h-4 text-primary-600" />
              </div>
            )}

            {/* Slot Number */}
            <div className={`text-xl font-bold mb-1 ${
              isBooked ? 'text-gray-400' : isSelected ? 'text-primary-600' : 'text-gray-700'
            }`}>
              #{slot.queue_number}
            </div>

            {/* Estimated Time */}
            <div className={`text-xs flex items-center justify-center space-x-1 ${
              isBooked ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <span>{formatTime(slot.estimated_time)}</span>
            </div>

            {/* Booked Label */}
            {isBooked && (
              <div className="text-xs text-gray-400 mt-1">Booked</div>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default SlotGrid;
