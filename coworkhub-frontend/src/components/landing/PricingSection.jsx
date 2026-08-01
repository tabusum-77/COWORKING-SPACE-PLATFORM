import React from 'react';
import { Check } from 'lucide-react';
import Button from '../common/Button';
import { useNavigate } from 'react-router-dom';
import Logo from '../common/Logo';

const PLANS = [
  {
    name: 'Hot Desk',
    price: '999',
    desc: 'Perfect for freelancers & remote workers seeking flexible workspace access.',
    features: [
      'Access to communal hot-desking zones',
      'High-speed enterprise Wi-Fi link',
      'Complimentary premium tea & coffee',
      'Access to open social lounges',
      'Standard online customer support'
    ],
    popular: false,
    cta: 'Get Started'
  },
  {
    name: 'Dedicated Desk',
    price: '2,999',
    desc: 'Your own personal desk in a shared office room. Lockable cabinet included.',
    features: [
      '24/7 keycard access to the facility',
      'Dedicated desk + ergonomic chair',
      'Personal lockable drawer storage',
      '₹500 monthly printing credits',
      'Priority ticket response times'
    ],
    popular: true,
    cta: 'Reserve Desk'
  },
  {
    name: 'Private Office',
    price: '9,999',
    desc: 'Enclosed corporate offices styled for high-growth teams of 2 to 6 professionals.',
    features: [
      'Fully private locked office spaces',
      '15 hours free meeting room credits',
      'Custom mailing address coordinates',
      'Gourmet coffee & cafeteria benefits',
      'White glove support staff assistance'
    ],
    popular: false,
    cta: 'Book Cabin'
  },
  {
    name: 'Enterprise Plan',
    price: 'Custom',
    desc: 'Comprehensive floor layouts, branding controls, and custom bandwidth scales.',
    features: [
      'Bespoke architectural layout options',
      'Isolated fiber network lines',
      'Unlimited printing & mail handling',
      'Dedicated on-site account manager',
      'Full conference stage reservations'
    ],
    popular: false,
    cta: 'Contact Sales'
  }
];

export default function PricingSection() {
  const navigate = useNavigate();

  const handleCta = (plan) => {
    if (plan.price === 'Custom') {
      navigate('/contact');
    } else {
      navigate('/register');
    }
  };

  return (
    <section className="py-28 bg-white dark:bg-navy-900 border-b border-gray-100 dark:border-gray-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Logo in section header */}
        <div className="flex justify-center mb-6">
          <Logo showText={false} size="md" />
        </div>

        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary-500">Flexible Rates</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#0B1F44] dark:text-white tracking-tight">
            Plans That Scale With Your Team
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-medium">
            Select flat monthly memberships or pay-per-use hourly bookings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PLANS.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-white dark:bg-navy-950 border p-8 rounded-[24px] flex flex-col justify-between relative transition-all duration-300 shadow-sm ${
                plan.popular
                  ? 'border-primary-500 dark:border-primary-400 shadow-xl shadow-primary-500/5 ring-2 ring-primary-500/50 scale-102 z-10'
                  : 'border-gray-100 dark:border-gray-800/80'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-[9px] uppercase font-black tracking-widest shadow-md">
                  Recommended
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-[#0B1F44] dark:text-white mb-2">{plan.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-6 font-medium">{plan.desc}</p>
                <div className="flex items-baseline gap-1 mb-8">
                  {plan.price !== 'Custom' && <span className="text-sm font-semibold text-gray-400">₹</span>}
                  <span className="text-4xl font-extrabold tracking-tight text-[#0B1F44] dark:text-white">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-sm text-gray-400">/ mo</span>}
                </div>
                <hr className="border-gray-100 dark:border-gray-800/50 mb-8" />
                <ul className="flex flex-col gap-4 text-sm text-gray-600 dark:text-gray-300 font-medium">
                  {plan.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <Check size={18} className="text-primary-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                onClick={() => handleCta(plan)}
                className="w-full py-3.5 mt-8 font-bold rounded-[14px]"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
