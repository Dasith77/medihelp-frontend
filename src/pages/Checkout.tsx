import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { ArrowLeft, Calendar, Clock, User, CreditCard, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Layout from '@/components/layout/Layout';
import PatientForm from '@/components/booking/PatientForm';
import { Patient, BookingItem, Booking } from '@/types';
import { addBooking, generateReferenceNumber } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

interface CheckoutData {
  sessionId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  sessionTime: string;
  slots: Array<{
    id: string;
    queueNumber: number;
    approximateTime: string;
  }>;
}

const Checkout = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState<Record<number, Record<string, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('checkoutData');
    if (stored) {
      const data = JSON.parse(stored) as CheckoutData;
      setCheckoutData(data);
      // Initialize empty patient forms for each slot
      setPatients(data.slots.map(() => ({ name: '', phone: '', email: '' })));
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!checkoutData) {
    return null;
  }

  const validatePatient = (patient: Patient, index: number): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (!patient.name.trim()) errs.name = 'Name is required';
    if (!patient.phone.trim()) errs.phone = 'Phone is required';
    else if (!/^0\d{9}$/.test(patient.phone.replace(/\s/g, ''))) {
      errs.phone = 'Invalid phone number';
    }
    if (!patient.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patient.email)) {
      errs.email = 'Invalid email address';
    }
    return errs;
  };

  const handlePatientChange = (index: number, patient: Patient) => {
    const newPatients = [...patients];
    newPatients[index] = patient;
    setPatients(newPatients);
    
    // Clear errors for this patient
    if (errors[index]) {
      const newErrors = { ...errors };
      delete newErrors[index];
      setErrors(newErrors);
    }
  };

  const handleSubmit = () => {
    // Validate all patients
    const newErrors: Record<number, Record<string, string>> = {};
    let hasErrors = false;

    patients.forEach((patient, index) => {
      const patientErrors = validatePatient(patient, index);
      if (Object.keys(patientErrors).length > 0) {
        newErrors[index] = patientErrors;
        hasErrors = true;
      }
    });

    if (hasErrors) {
      setErrors(newErrors);
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields correctly.',
        variant: 'destructive',
      });
      return;
    }

    if (!acceptTerms) {
      toast({
        title: 'Terms Required',
        description: 'Please accept the terms and conditions.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    // Create booking
    const bookingItems: BookingItem[] = checkoutData.slots.map((slot, index) => ({
      slotId: slot.id,
      queueNumber: slot.queueNumber,
      approximateTime: slot.approximateTime,
      patient: patients[index],
    }));

    const booking: Booking = {
      id: crypto.randomUUID(),
      referenceNumber: generateReferenceNumber(),
      sessionId: checkoutData.sessionId,
      doctorId: checkoutData.doctorId,
      date: checkoutData.date,
      items: bookingItems,
      status: 'confirmed',
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
    };

    addBooking(booking);

    // Clear checkout data
    sessionStorage.removeItem('checkoutData');

    // Navigate to confirmation
    navigate(`/confirmation/${booking.referenceNumber}`);
  };

  return (
    <Layout showFooter={false}>
      <div className="container py-8 pb-24">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 -ml-2"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Slot Selection
        </Button>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="font-heading text-2xl font-bold mb-2">Complete Your Booking</h1>
              <p className="text-muted-foreground">
                Enter patient details for each selected time slot
              </p>
            </div>

            {/* Patient Forms */}
            {checkoutData.slots.map((slot, index) => (
              <PatientForm
                key={slot.id}
                index={index}
                queueNumber={slot.queueNumber}
                approximateTime={slot.approximateTime}
                patient={patients[index]}
                onChange={(patient) => handlePatientChange(index, patient)}
                errors={errors[index]}
              />
            ))}

            {/* Terms */}
            <Card className="card-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="terms"
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(checked === true)}
                  />
                  <div className="space-y-1">
                    <Label htmlFor="terms" className="text-sm cursor-pointer">
                      I accept the terms and conditions
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      By booking, you agree to arrive 15 minutes before your appointment time.
                      Cancellations should be made at least 2 hours in advance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="card-shadow sticky top-24">
              <CardHeader>
                <CardTitle className="font-heading">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                    <User className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">{checkoutData.doctorName}</p>
                    <p className="text-sm text-muted-foreground">Doctor</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{format(parseISO(checkoutData.date), 'EEEE, MMMM d, yyyy')}</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{checkoutData.sessionTime}</span>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-sm font-medium mb-2">Selected Slots ({checkoutData.slots.length})</p>
                  <div className="space-y-2">
                    {checkoutData.slots.map((slot) => (
                      <div key={slot.id} className="flex justify-between text-sm">
                        <span>Queue #{slot.queueNumber}</span>
                        <span className="text-muted-foreground">~{slot.approximateTime}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Alert className="bg-warning/10 border-warning/20">
                  <CreditCard className="h-4 w-4 text-warning" />
                  <AlertDescription className="text-sm">
                    <strong>Payment:</strong> Cash on Arrival
                  </AlertDescription>
                </Alert>

                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full"
                  size="lg"
                >
                  {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
