import { useSearchParams, useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '@/components/layout/Layout';
import SessionCard from '@/components/booking/SessionCard';
import { doctors, sessions } from '@/data/mockData';

const SearchResults = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const dateParam = searchParams.get('date');
  const doctorParam = searchParams.get('doctor') || 'any';

  const selectedDate = dateParam ? parseISO(dateParam) : new Date();
  const selectedDoctor = doctorParam === 'any' ? null : doctors.find(d => d.id === doctorParam);

  // Filter sessions based on search criteria
  const filteredSessions = sessions.filter((session) => {
    const matchesDate = session.date === format(selectedDate, 'yyyy-MM-dd');
    const matchesDoctor = !selectedDoctor || session.doctorId === selectedDoctor.id;
    return matchesDate && matchesDoctor;
  });

  const handleSelectSession = (sessionId: string) => {
    navigate(`/select-slots/${sessionId}`);
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6 -ml-2"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Search
        </Button>

        {/* Search Summary */}
        <Card className="mb-8 card-shadow">
          <CardContent className="p-6">
            <h1 className="font-heading text-2xl font-bold mb-4">Available Sessions</h1>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{format(selectedDate, 'EEEE, MMMM d, yyyy')}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="h-4 w-4" />
                <span>{selectedDoctor ? selectedDoctor.name : 'Any Doctor'}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {filteredSessions.length > 0 ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {filteredSessions.length} session{filteredSessions.length !== 1 ? 's' : ''} found
            </p>
            {filteredSessions.map((session) => {
              const doctor = doctors.find(d => d.id === session.doctorId)!;
              return (
                <SessionCard
                  key={session.id}
                  session={session}
                  doctor={doctor}
                  onSelect={() => handleSelectSession(session.id)}
                />
              );
            })}
          </div>
        ) : (
          <Card className="card-shadow">
            <CardContent className="p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Calendar className="h-8 w-8 text-muted-foreground" />
              </div>
              <h2 className="font-heading text-xl font-semibold mb-2">No Sessions Available</h2>
              <p className="text-muted-foreground mb-6">
                There are no sessions available for the selected date and doctor.
              </p>
              <Button onClick={() => navigate('/')}>
                Try Different Search
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default SearchResults;
