import { useState } from 'react';
import { format } from 'date-fns';
import { Users, ArrowRight, CheckCircle2, Clock, Phone, Mail } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { getBookings } from '@/data/mockData';
import { Booking } from '@/types';

const QueueManagement = () => {
  const { toast } = useToast();
  const [currentQueue, setCurrentQueue] = useState(3);
  const [bookings, setBookings] = useState<Booking[]>(getBookings());
  const [filterDate, setFilterDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const todayBookings = bookings.filter((b) => b.date === filterDate);
  const sortedBookings = [...todayBookings].sort((a, b) => {
    const aMinQueue = Math.min(...a.items.map((i) => i.queueNumber));
    const bMinQueue = Math.min(...b.items.map((i) => i.queueNumber));
    return aMinQueue - bMinQueue;
  });

  const handleNextPatient = () => {
    setCurrentQueue((prev) => prev + 1);
    toast({
      title: 'Queue advanced',
      description: `Now serving queue number ${currentQueue + 1}`,
    });
  };

  const handleUpdateQueue = (value: number) => {
    setCurrentQueue(value);
    toast({
      title: 'Queue updated',
      description: `Current queue number set to ${value}`,
    });
  };

  const handleMarkServed = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, status: 'completed' as const } : b
      )
    );
    toast({
      title: 'Patient marked as served',
      description: 'Booking status updated',
    });
  };

  const getStatus = (booking: Booking) => {
    const minQueue = Math.min(...booking.items.map((i) => i.queueNumber));
    if (booking.status === 'completed') return 'completed';
    if (minQueue < currentQueue) return 'passed';
    if (minQueue === currentQueue) return 'current';
    return 'waiting';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">Queue Management</h1>
        <p className="text-muted-foreground">Manage patient queue and track progress</p>
      </div>

      {/* Queue Control */}
      <Card>
        <CardHeader>
          <CardTitle>Current Queue Control</CardTitle>
          <CardDescription>Update the queue number being served</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div>
                <div className="text-4xl font-bold text-primary mb-1">{currentQueue}</div>
                <p className="text-sm text-muted-foreground">Currently serving</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleNextPatient} size="lg">
                <ArrowRight className="mr-2 h-4 w-4" />
                Next Patient
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const value = prompt('Enter queue number:');
                  if (value) handleUpdateQueue(parseInt(value) || 0);
                }}
                size="lg"
              >
                Set Manually
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Date Filter */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Today's Queue</CardTitle>
              <CardDescription>View and manage patient queue</CardDescription>
            </div>
            <Input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-auto"
            />
          </div>
        </CardHeader>
        <CardContent>
          {sortedBookings.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No bookings for this date</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Queue #</TableHead>
                    <TableHead>Patient Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedBookings.map((booking) => {
                    const status = getStatus(booking);
                    return booking.items.map((item, idx) => (
                      <TableRow key={`${booking.id}-${item.slotId}`}>
                        <TableCell className="font-semibold">
                          #{item.queueNumber}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{item.patient.name}</p>
                            {idx === 0 && (
                              <p className="text-xs text-muted-foreground">
                                Ref: {booking.referenceNumber}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="h-3 w-3" />
                              {item.patient.phone}
                            </div>
                            {item.patient.email && (
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Mail className="h-3 w-3" />
                                {item.patient.email}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            <span className="text-sm">{item.approximateTime}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              status === 'completed'
                                ? 'default'
                                : status === 'current'
                                ? 'default'
                                : status === 'passed'
                                ? 'secondary'
                                : 'outline'
                            }
                          >
                            {status === 'completed'
                              ? 'Completed'
                              : status === 'current'
                              ? 'Current'
                              : status === 'passed'
                              ? 'Passed'
                              : 'Waiting'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {status !== 'completed' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleMarkServed(booking.id)}
                            >
                              <CheckCircle2 className="mr-2 h-4 w-4" />
                              Mark Served
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ));
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default QueueManagement;

