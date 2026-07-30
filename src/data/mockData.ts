import { Doctor, Session, QueueSlot, Booking, QueueStatus } from '@/types';
import { format, addDays } from 'date-fns';

export const doctors: Doctor[] = [
  {
    id: 'dr-1',
    name: 'Dr. Samantha Perera',
    specialization: 'General Physician',
    imageUrl: '/placeholder.svg',
  },
  {
    id: 'dr-2',
    name: 'Dr. Rohan Fernando',
    specialization: 'Family Medicine',
    imageUrl: '/placeholder.svg',
  },
];

const today = format(new Date(), 'yyyy-MM-dd');
const tomorrow = format(addDays(new Date(), 1), 'yyyy-MM-dd');

export const sessions: Session[] = [
  // Today's sessions
  {
    id: 'session-1',
    doctorId: 'dr-1',
    date: today,
    startTime: '09:00',
    endTime: '12:00',
    maxPatients: 12,
    bookedCount: 5,
    status: 'available',
  },
  {
    id: 'session-2',
    doctorId: 'dr-1',
    date: today,
    startTime: '15:00',
    endTime: '18:00',
    maxPatients: 12,
    bookedCount: 10,
    status: 'few-slots',
  },
  {
    id: 'session-3',
    doctorId: 'dr-2',
    date: today,
    startTime: '09:00',
    endTime: '12:00',
    maxPatients: 10,
    bookedCount: 10,
    status: 'fully-booked',
  },
  {
    id: 'session-4',
    doctorId: 'dr-2',
    date: today,
    startTime: '15:00',
    endTime: '18:00',
    maxPatients: 10,
    bookedCount: 3,
    status: 'available',
  },
  // Tomorrow's sessions
  {
    id: 'session-5',
    doctorId: 'dr-1',
    date: tomorrow,
    startTime: '09:00',
    endTime: '12:00',
    maxPatients: 12,
    bookedCount: 2,
    status: 'available',
  },
  {
    id: 'session-6',
    doctorId: 'dr-2',
    date: tomorrow,
    startTime: '15:00',
    endTime: '18:00',
    maxPatients: 10,
    bookedCount: 0,
    status: 'available',
  },
];

export const generateQueueSlots = (session: Session): QueueSlot[] => {
  const slots: QueueSlot[] = [];
  const [startHour, startMinute] = session.startTime.split(':').map(Number);
  const avgMinutesPerPatient = 15;

  for (let i = 1; i <= session.maxPatients; i++) {
    const totalMinutes = startMinute + (i - 1) * avgMinutesPerPatient;
    const hour = startHour + Math.floor(totalMinutes / 60);
    const minute = totalMinutes % 60;
    const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;

    slots.push({
      id: `${session.id}-slot-${i}`,
      sessionId: session.id,
      queueNumber: i,
      approximateTime: time,
      isBooked: i <= session.bookedCount,
    });
  }

  return slots;
};

// Mock bookings storage (in real app, this would be in database)
let bookings: Booking[] = [];

export const getBookings = () => bookings;

export const addBooking = (booking: Booking) => {
  bookings.push(booking);
  return booking;
};

export const getBookingByReference = (reference: string): Booking | undefined => {
  return bookings.find(b => b.referenceNumber === reference);
};

// Mock queue status
export const queueStatuses: Record<string, QueueStatus> = {
  'session-1': {
    sessionId: 'session-1',
    currentQueueNumber: 3,
    isSessionStarted: true,
    isSessionEnded: false,
  },
  'session-2': {
    sessionId: 'session-2',
    currentQueueNumber: 0,
    isSessionStarted: false,
    isSessionEnded: false,
  },
};

export const generateReferenceNumber = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'BK-';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};
