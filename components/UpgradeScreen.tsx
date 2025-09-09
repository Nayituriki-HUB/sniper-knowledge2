import React, { useState } from 'react';
import { playSound, SoundEffect } from '../services/soundService';

interface UpgradeScreenProps {
  onUpgradeSuccess: () => void;
  onBack: () => void;
}

type CardType = 'visa' | 'mastercard' | 'amex' | null;

// --- Helper Functions and Components ---

// SVG Card Icons
const CardIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
);
const VisaIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" aria-hidden="true"><path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#1A1F71"/><path d="M12.9 20.3H8.7L5.1 3.8h4.2l2.1 11.4 2.2-11.4h3.9L12.9 20.3zM23.1 4.1l-4.1 16.2h4l4.1-16.2h-4zM29.5 13.9l-1.3-4.1c-.2-.6-.3-1.1-.5-1.6h-.1c-.1.5-.2 1.1-.4 1.6l-1.3 4.1h4.1zM34.3 20.3h4.2L35.2 3.8h-4.2c-.6 0-1.1.3-1.3.8l-3.3 12 .1 1.7h4.1l.6-2.1h3.1l.4 2.1z" fill="#fff"/></svg>
);
const MastercardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" aria-hidden="true"><path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#222"/><circle cx="15" cy="12" r="7" fill="#EB001B"/><circle cx="23" cy="12" r="7" fill="#F79E1B" fillOpacity=".8"/></svg>
);
const AmexIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="38" height="24" viewBox="0 0 38 24" aria-hidden="true"><path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#0077C8"/><path d="M11.6 8.1h14.9v7.8H11.6V8.1z" fill="#F2F2F2"/><path d="M11.6 12h14.9v1.2H11.6V12zM15.9 8.1h1.2v7.8h-1.2V8.1zM20.9 8.1h1.2v7.8h-1.2V8.1zM11.6 8.1h2.3v1.2h-2.3V8.1zM24.2 8.1h2.3v1.2h-2.3V8.1zM11.6 14.7h2.3v1.2h-2.3v-1.2zM24.2 14.7h2.3v1.2h-2.3v-1.2z" fill="#0077C8"/></svg>
);

const getCardType = (cardNumber: string): CardType => {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (/^4/.test(cleaned)) return 'visa';
  if (/^5[1-5]/.test(cleaned)) return 'mastercard';
  if (/^3[47]/.test(cleaned)) return 'amex';
  return null;
};

const isValidLuhn = (cardNumber: string): boolean => {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (!/^\d+$/.test(cleaned)) return false;

  let sum = 0;
  let shouldDouble = false;
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i), 10);
    if (shouldDouble) {
      if ((digit *= 2) > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0 && cleaned.length > 0;
};


const UpgradeScreen: React.FC<UpgradeScreenProps> = ({ onUpgradeSuccess, onBack }) => {
  const [cardDetails, setCardDetails] = useState({
    name: '',
    number: '',
    expiry: '',
    cvv: '',
  });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [cardType, setCardType] = useState<CardType>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;
    
    if (name === 'number') {
      const cleaned = value.replace(/\D/g, '');
      formattedValue = cleaned.replace(/(\d{4})/g, '$1 ').trim();
      setCardType(getCardType(cleaned));
    }
    if (name === 'expiry') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})/, '$1/').slice(0, 5);
    }
    if (name === 'cvv') {
        formattedValue = value.replace(/\D/g, '');
    }
    
    setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound(SoundEffect.Click);
    setError('');

    // --- Enhanced Validation ---
    if (!cardDetails.name || !cardDetails.number || !cardDetails.expiry || !cardDetails.cvv) {
      setError('All fields are required.');
      return;
    }
    if (!isValidLuhn(cardDetails.number)) {
      setError('Please enter a valid card number.');
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) {
      setError('Please enter expiry date in MM/YY format.');
      return;
    }
    const amexCvv = cardType === 'amex' ? 4 : 3;
    if (cardDetails.cvv.length < 3 || cardDetails.cvv.length > amexCvv) {
      setError(`Please enter a valid ${amexCvv}-digit CVV.`);
      return;
    }

    setProcessing(true);
    setTimeout(() => {
      onUpgradeSuccess();
    }, 2500); // Simulate API call
  };

  const renderCardIcon = () => {
    const iconClass = "absolute right-3 top-1/2 -translate-y-1/2";
    switch(cardType) {
        case 'visa': return <VisaIcon className={iconClass} />;
        case 'mastercard': return <MastercardIcon className={iconClass} />;
        case 'amex': return <AmexIcon className={iconClass} />;
        default: return <CardIcon className={`${iconClass} text-gray-400`} />;
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-full text-white animate-fadeIn">
      <h1 className="text-5xl font-orbitron text-yellow-300 tracking-wider">UPGRADE TO PRO</h1>
      <p className="mt-4 text-lg text-gray-300 font-roboto-mono">Unlock your full potential for a one-time fee of $500.</p>
      
      <form onSubmit={handleSubmit} className="mt-8 w-full max-w-md p-8 bg-gray-800/80 border-2 border-cyan-400 rounded-lg space-y-4">
        <p className="text-center text-sm font-roboto-mono p-2 rounded-md bg-yellow-500/20 text-yellow-300 font-bold">
            For demonstration purposes only. Do not enter real credit card information.
        </p>
        <div>
          <label className="block text-cyan-300 font-roboto-mono" htmlFor="name">Cardholder Name</label>
          <input type="text" name="name" id="name" value={cardDetails.name} onChange={handleInputChange} className="w-full p-2 bg-gray-900 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-300"/>
        </div>
        <div>
          <label className="block text-cyan-300 font-roboto-mono" htmlFor="number">Card Number</label>
          <div className="relative">
            <input type="text" name="number" id="number" placeholder="0000 0000 0000 0000" maxLength={cardType === 'amex' ? 17 : 19} value={cardDetails.number} onChange={handleInputChange} className="w-full p-2 pr-12 bg-gray-900 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-300"/>
            {renderCardIcon()}
          </div>
        </div>
        <div className="flex space-x-4">
          <div className="flex-1">
            <label className="block text-cyan-300 font-roboto-mono" htmlFor="expiry">Expiry Date</label>
            <input type="text" name="expiry" id="expiry" placeholder="MM/YY" maxLength={5} value={cardDetails.expiry} onChange={handleInputChange} className="w-full p-2 bg-gray-900 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-300"/>
          </div>
          <div className="flex-1">
            <label className="block text-cyan-300 font-roboto-mono" htmlFor="cvv">CVV</label>
            <input type="text" name="cvv" id="cvv" placeholder={cardType === 'amex' ? '1234' : '123'} maxLength={4} value={cardDetails.cvv} onChange={handleInputChange} className="w-full p-2 bg-gray-900 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-300"/>
          </div>
        </div>
        
        {error && <p className="text-red-500 text-center font-roboto-mono text-sm">{error}</p>}

        {processing ? (
            <div className="text-center text-cyan-300 font-orbitron">
                <div className="w-8 h-8 mx-auto border-4 border-dashed rounded-full animate-spin border-cyan-300"></div>
                <p className="mt-2">Processing Payment...</p>
            </div>
        ) : (
             <div className="flex items-center justify-between pt-4">
                <button type="button" onClick={() => {
                  playSound(SoundEffect.Click);
                  onBack();
                }} className="px-6 py-3 font-orbitron text-lg text-cyan-300 border-2 border-cyan-300 rounded-md hover:bg-cyan-300 hover:text-gray-900 transition-colors">
                    CANCEL
                </button>
                <button type="submit" className="px-6 py-3 font-orbitron text-lg text-gray-900 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors">
                    PAY $500
                </button>
            </div>
        )}
      </form>
    </div>
  );
};

export default UpgradeScreen;