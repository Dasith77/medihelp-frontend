import { Stethoscope, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="container py-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg hero-gradient">
                <Stethoscope className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-heading text-lg font-semibold text-foreground">
                MediCare
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted healthcare partner. Quality medical care for you and your family.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-foreground">Contact Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+94 11 234 5678</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@medicare.lk</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>123 Health Street, Colombo</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 text-foreground">Opening Hours</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
              <li>Saturday: 9:00 AM - 1:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} MediCare Dispensary. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
