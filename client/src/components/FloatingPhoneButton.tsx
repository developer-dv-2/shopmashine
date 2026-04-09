import { Phone } from 'lucide-react';
import { PHONE_NUMBER } from '@/lib/constants';

export function FloatingPhoneButton() {
  const phoneNumber = PHONE_NUMBER;
  
  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <button
      className="floating-phone-btn"
      onClick={handleCall}
      aria-label="Call us"
      data-testid="floating-phone-button"
    >
      <Phone className="floating-phone-icon" />
    </button>
  );
}