import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { CheckCircle2, Calendar, Clock, User, Mail, CreditCard, Copy, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Layout from '@/components/layout/Layout';
import { Booking } from '@/types';
import { getBookingByReference, doctors } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

const Confirmation = () => {
  const { reference } = useParams<{ reference: string }>();
  const { toast } = useToast();
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (reference) {
      const found = getBookingByReference(reference);
      setBooking(found || null);
    }
  }, [reference]);

  const handleCopyReference = () => {
    if (booking) {
      navigator.clipboard.writeText(booking.referenceNumber);
      toast({
        title: 'Copied!',
        description: 'Reference number copied to clipboard.',
      });
    }
  };

  if (!booking) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <h1 className="font-heading text-2xl font-bold mb-4">Booking Not Found</h1>
          <p className="text-muted-foreground mb-6">
            We couldn't find a booking with that reference number.
          </p>
          <Button asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const doctor = doctors.find(d => d.id === booking.doctorId);
  const trackingUrl = `${window.location.origin}/track/${booking.referenceNumber}`;

  return (
    <Layout>
      <div className="container py-12">
        <div className="mx-auto max-w-2xl">
          {/* Success Header */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-10 w-10 text-success" />
            </div>
            <h1 className="font-heading text-3xl font-bold mb-2">Booking Confirmed!</h1>
            <p className="text-muted-foreground">
              Your appointment has been successfully booked.
            </p>
          </div>

          {/* Reference Card */}
          <Card className="mb-6 card-shadow border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Booking Reference</p>
                  <p className="font-heading text-2xl font-bold text-primary">{booking.referenceNumber}</p>
                </div>
                <Button variant="outline" size="icon" onClick={handleCopyReference}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Email Notification */}
          <Card className="mb-6 card-shadow bg-secondary/30">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Confirmation email sent!</p>
                  <p className="text-sm text-muted-foreground">
                    Check your email for booking details and tracking link.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Booking Details */}
          <Card className="mb-6 card-shadow">
            <CardHeader>
              <CardTitle className="font-heading">Booking Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                  <User className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <p className="font-medium">{doctor?.name}</p>
                  <p className="text-sm text-muted-foreground">{doctor?.specialization}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{format(parseISO(booking.date), 'EEEE, MMMM d, yyyy')}</span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <span>Payment: Cash on Arrival</span>
                <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                  Pending
                </Badge>
              </div>

              <Separator />

              {/* Patient Details */}
              <div>
                <h3 className="font-semibold mb-3">Appointments ({booking.items.length})</h3>
                <div className="space-y-3">
                  {booking.items.map((item, index) => (
                    <div
                      key={item.slotId}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-heading font-bold text-primary">
                          {item.queueNumber}
                        </div>
                        <div>
                          <p className="font-medium">{item.patient.name}</p>
                          <p className="text-xs text-muted-foreground">{item.patient.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm">
                          <Clock className="h-3 w-3" />
                          <span>~{item.approximateTime}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild className="flex-1">
              <Link to={`/track/${booking.referenceNumber}`}>
                <ExternalLink className="mr-2 h-4 w-4" />
                Track Your Queue
              </Link>
            </Button>
            <Button variant="outline" asChild className="flex-1">
              <Link to="/">Book Another Appointment</Link>
            </Button>
          </div>

          {/* Tracking Link */}
          <Card className="mt-6 card-shadow">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-2">Tracking Link (share with patients)</p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs bg-muted p-2 rounded overflow-x-auto">
                  {trackingUrl}
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(trackingUrl);
                    toast({ title: 'Copied!', description: 'Tracking link copied.' });
                  }}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Confirmation;
