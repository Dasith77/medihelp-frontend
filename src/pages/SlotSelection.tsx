import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { ArrowLeft, Calendar, Clock, User, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Layout from '@/components/layout/Layout';
import SlotGrid from '@/components/booking/SlotGrid';
import { doctors, sessions, generateQueueSlots } from '@/data/mockData';

const SlotSelection = () => {
  const navigate = useNavigate();
  const { sessionId } = useParams<{ sessionId: string }>();
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);

  const session = sessions.find(s => s.id === sessionId);
  const doctor = session ? doctors.find(d => d.id === session.doctorId) : null;
  const slots = useMemo(() => session ? generateQueueSlots(session) : [], [session]);

  if (!session || !doctor) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <h1 className="font-heading text-2xl font-bold mb-4">Session Not Found</h1>
          <Button onClick={() => navigate('/')}>Return Home</Button>
        </div>
      </Layout>
    );
  }

  const handleSlotToggle = (slotId: string) => {
    setSelectedSlots(prev => 
      prev.includes(slotId)
        ? prev.filter(id => id !== slotId)
        : [...prev, slotId]
    );
  };

  const handleProceedToCheckout = () => {
    // Store selected slots in session storage for checkout
    const selectedSlotsData = slots
      .filter(s => selectedSlots.includes(s.id))
      .map(s => ({
        id: s.id,
        queueNumber: s.queueNumber,
        approximateTime: s.approximateTime,
      }));

    sessionStorage.setItem('checkoutData', JSON.stringify({
      sessionId: session.id,
      doctorId: doctor.id,
      doctorName: doctor.name,
      date: session.date,
      sessionTime: `${session.startTime} - ${session.endTime}`,
      slots: selectedSlotsData,
    }));

    navigate('/checkout');
  };

  const selectedSlotDetails = slots.filter(s => selectedSlots.includes(s.id));
  const availableSlots = slots.filter(s => !s.isBooked);

  return (
    <Layout showFooter={false}>
      <div className="container py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 -ml-2"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Sessions
        </Button>

        {/* Session Info */}
        <Card className="mb-8 card-shadow">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
                  <User className="h-7 w-7 text-secondary-foreground" />
                </div>
                <div>
                  <h1 className="font-heading text-xl font-bold">{doctor.name}</h1>
                  <p className="text-muted-foreground">{doctor.specialization}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {format(parseISO(session.date), 'MMM d, yyyy')}
                </Badge>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {session.startTime} - {session.endTime}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Slot Selection */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-heading text-lg font-semibold">Select Your Time Slots</h2>
              <p className="text-sm text-muted-foreground">
                {availableSlots.length} slots available • Select one or more for family booking
              </p>
            </div>
          </div>
          
          <SlotGrid
            slots={slots}
            selectedSlots={selectedSlots}
            onSlotToggle={handleSlotToggle}
          />
        </div>
      </div>

      {/* Bottom Bar */}
      {selectedSlots.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 p-4">
          <div className="container">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{selectedSlots.length} slot{selectedSlots.length !== 1 ? 's' : ''} selected</p>
                  <p className="text-sm text-muted-foreground">
                    Queue: {selectedSlotDetails.map(s => `#${s.queueNumber}`).join(', ')}
                  </p>
                </div>
              </div>
              <Button onClick={handleProceedToCheckout} size="lg">
                Proceed to Checkout
              </Button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default SlotSelection;
