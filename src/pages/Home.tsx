import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Calendar, Search, ClipboardList, Stethoscope, Heart, Shield, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Layout from '@/components/layout/Layout';
import DoctorSelect from '@/components/booking/DoctorSelect';
import { doctors } from '@/data/mockData';
import { cn } from '@/lib/utils';

const Home = () => {
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState('any');
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [trackingRef, setTrackingRef] = useState('');

  const handleSearch = () => {
    if (!selectedDate) return;
    
    const params = new URLSearchParams({
      date: format(selectedDate, 'yyyy-MM-dd'),
      doctor: selectedDoctor,
    });
    navigate(`/search?${params.toString()}`);
  };

  const handleTrackBooking = () => {
    if (trackingRef.trim()) {
      navigate(`/track/${trackingRef.trim()}`);
    }
  };

  const features = [
    {
      icon: Clock,
      title: 'Real-Time Updates',
      description: 'Track your queue status live',
    },
    {
      icon: Shield,
      title: 'Secure Booking',
      description: 'Your data is protected',
    },
    {
      icon: Heart,
      title: 'Family Booking',
      description: 'Book for multiple patients',
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center text-primary-foreground">
            <div className="mb-6 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/20 backdrop-blur">
                <Stethoscope className="h-8 w-8" />
              </div>
            </div>
            <h1 className="font-heading text-3xl font-bold md:text-5xl mb-4">
              Channel Your Doctor Online
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8">
              Book appointments with our experienced doctors. Quick, easy, and hassle-free.
            </p>

            {/* Search Card */}
            <Card className="mx-auto max-w-2xl card-shadow">
              <CardContent className="p-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2 text-left">
                    <Label className="text-foreground">Select Doctor</Label>
                    <DoctorSelect
                      doctors={doctors}
                      value={selectedDoctor}
                      onChange={setSelectedDoctor}
                    />
                  </div>

                  <div className="space-y-2 text-left">
                    <Label className="text-foreground">Select Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            'h-12 w-full justify-start text-left font-normal bg-card',
                            !selectedDate && 'text-muted-foreground'
                          )}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <Button
                  onClick={handleSearch}
                  disabled={!selectedDate}
                  className="mt-6 w-full h-12 text-base"
                  size="lg"
                >
                  <Search className="mr-2 h-5 w-5" />
                  Search Available Sessions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Track Booking Section */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <Card className="mx-auto max-w-xl card-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <ClipboardList className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-lg">Track Your Booking</h2>
                  <p className="text-sm text-muted-foreground">Enter your booking reference</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Input
                  placeholder="e.g., BK-XXXXXXXX"
                  value={trackingRef}
                  onChange={(e) => setTrackingRef(e.target.value)}
                  className="h-11"
                />
                <Button onClick={handleTrackBooking} disabled={!trackingRef.trim()}>
                  Track
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="font-heading text-2xl font-bold text-center mb-10">Why Choose Us</h2>
          <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
            {features.map((feature) => (
              <Card key={feature.title} className="card-shadow text-center">
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
                    <feature.icon className="h-7 w-7 text-secondary-foreground" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
