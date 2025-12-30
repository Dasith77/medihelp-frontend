import { Stethoscope, Phone, Mail, MapPin } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 rounded-lg bg-primary-100">
                <Stethoscope className="w-5 h-5 text-primary-600" />
              </div>
              <span className="text-lg font-bold text-gray-900">MediCare</span>
            </div>
            <p className="text-gray-600 text-sm">
              Your trusted healthcare partner. Quality medical care for you and your family.
            </p>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-600 text-sm">
                <Phone className="w-4 h-4 text-primary-500" />
                <span>+94 11 234 5678</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 text-sm">
                <Mail className="w-4 h-4 text-primary-500" />
                <span>info@medicare.lk</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 text-sm">
                <MapPin className="w-4 h-4 text-primary-500" />
                <span>123 Health Street, Colombo</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Opening Hours</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 9:00 AM - 1:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} MediCare Dispensary. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
