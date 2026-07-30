import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { Calendar, Clock, User, CreditCard, RefreshCw, Home, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import Layout from '@/components/layout/Layout';
import { Booking, QueueStatus } from '@/types';
import { getBookingByReference, doctors, queueStatuses } from '@/data/mockData';
import { cn } from '@/lib/utils';

const TrackBooking = () => {
  const { reference } = useParams<{ reference: string }>();
  const navigate = useNavigate();
  const [searchRef, setSearchRef] = useState(reference || '');
  const [booking, setBooking] = useState<Booking | null>(null);
  const [queueStatus, setQueueStatus] = useState<QueueStatus | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (reference) {
      const found = getBookingByReference(reference);
      if (found) {
        setBooking(found);
        setNotFound(false);
        // Get queue status for the session
        const status = queueStatuses[found.sessionId];
        setQueueStatus(status || null);
      } else {
        setBooking(null);
        setNotFound(true);
      }
    }
  }, [reference]);

  const handleSearch = () => {
    if (searchRef.trim()) {
      navigate(`/track/${searchRef.trim()}`);
    }
  };

  const doctor = booking ? doctors.find(d => d.id === booking.doctorId) : null;

  // Show search form if no reference or not found
  if (!reference || notFound) {
    return (
      <Layout>
        <div className="container py-16">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <Search className="h-8 w-8 text-secondary-foreground" />
            </div>
            <h1 className="font-heading text-2xl font-bold mb-2">Track Your Booking</h1>
            <p className="text-muted-foreground mb-6">
              Enter your booking reference number to view your appointment status.
            </p>

            {notFound && (
              <Card className="mb-6 border-destructive/20 bg-destructive/5">
                <CardContent className="p-4">
                  <p className="text-sm text-destructive">
                    Booking not found. Please check your reference number.
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="flex gap-3">
              <Input
                placeholder="e.g., BK-XXXXXXXX"
                value={searchRef}
                onChange={(e) => setSearchRef(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="h-12"
              />
              <Button onClick={handleSearch} size="lg">
                Track
              </Button>
            </div>

            <Button variant="link" asChild className="mt-4">
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Return Home
              </Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  if (!booking) {
    return null;
  }

  const isSessionStarted = queueStatus?.isSessionStarted;
  const currentQueue = queueStatus?.currentQueueNumber || 0;

  return (
    <Layout>
      <div className="container py-8">
        <div className="mx-auto max-w-2xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h1 className="font-heading text-2xl font-bold">Track Your Booking</h1>
              <Button variant="ghost" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
            </div>
            <p className="text-muted-foreground">Reference: {booking.referenceNumber}</p>
          </div>

          {/* Queue Status Card - Only show if session started */}
          {isSessionStarted ? (
            <Card className="mb-6 card-shadow border-primary/20 overflow-hidden">
              <div className="hero-gradient p-6 text-primary-foreground">
                <p className="text-sm opacity-80 mb-1">Current Queue Number</p>
                <p className="font-heading text-6xl font-bold animate-pulse-soft">{currentQueue}</p>
              </div>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-4">Your Queue Numbers</p>
                <div className="flex flex-wrap gap-3">
                  {booking.items.map((item) => {
                    const isYourTurn = item.queueNumber === currentQueue;
                    const isPassed = item.queueNumber < currentQueue;
                    const isWaiting = item.queueNumber > currentQueue;

                    return (
                      <div
                        key={item.slotId}
                        className={cn(
                          'flex flex-col items-center p-4 rounded-lg border-2 min-w-[100px]',
                          isYourTurn && 'bg-success/10 border-success animate-pulse-soft',
                          isPassed && 'bg-muted border-muted-foreground/20 opacity-50',
                          isWaiting && 'bg-card border-border'
                        )}
                      >
                        <span className={cn(
                          'font-heading text-2xl font-bold',
                          isYourTurn && 'text-success',
                          isPassed && 'text-muted-foreground',
                          isWaiting && 'text-foreground'
                        )}>
                          #{item.queueNumber}
                        </span>
                        <span className="text-xs text-muted-foreground mt-1">{item.patient.name}</span>
                        <Badge
                          variant="outline"
                          className={cn(
                            'mt-2 text-xs',
                            isYourTurn && 'bg-success/20 text-success border-success/30',
                            isPassed && 'bg-muted text-muted-foreground',
                            isWaiting && 'bg-secondary text-secondary-foreground'
                          )}
                        >
                          {isYourTurn ? "Your Turn!" : isPassed ? "Completed" : `${item.queueNumber - currentQueue} ahead`}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="mb-6 card-shadow bg-muted/50">
              <CardContent className="p-6 text-center">
                <Clock className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h2 className="font-heading text-lg font-semibold mb-2">Session Not Started Yet</h2>
                <p className="text-sm text-muted-foreground">
                  Queue updates will appear here once the doctor starts the session.
                </p>
              </CardContent>
            </Card>
          )}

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
                <Badge
                  variant="outline"
                  className={cn(
                    booking.paymentStatus === 'paid'
                      ? 'bg-success/10 text-success border-success/20'
                      : 'bg-warning/10 text-warning border-warning/20'
                  )}
                >
                  {booking.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                </Badge>
              </div>

              <Separator />

              {/* Patient Details */}
              <div>
                <h3 className="font-semibold mb-3">Your Appointments</h3>
                <div className="space-y-3">
                  {booking.items.map((item) => (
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
                          <p className="text-xs text-muted-foreground">{item.patient.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>~{item.approximateTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" asChild className="flex-1">
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Return Home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TrackBooking;
