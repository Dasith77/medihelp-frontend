export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  imageUrl?: string;
}

export interface Session {
  id: string;
  doctorId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  maxPatients: number;
  bookedCount: number;
  status: 'available' | 'few-slots' | 'fully-booked';
}

export interface QueueSlot {
  id: string;
  sessionId: string;
  queueNumber: number;
  approximateTime: string; // HH:mm
  isBooked: boolean;
}

export interface Patient {
  name: string;
  phone: string;
  email: string;
  age?: number;
}

export interface BookingItem {
  slotId: string;
  queueNumber: number;
  approximateTime: string;
  patient: Patient;
}

export interface Booking {
  id: string;
  referenceNumber: string;
  sessionId: string;
  doctorId: string;
  date: string;
  items: BookingItem[];
  status: 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid';
  createdAt: string;
}

export interface QueueStatus {
  sessionId: string;
  currentQueueNumber: number;
  isSessionStarted: boolean;
  isSessionEnded: boolean;
}
