import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    q: "How does the hourly booking work?",
    a: "Select your desired workspace (meeting room, lounge, desk), pick the specific date/time range on the calendar, verify availability, and complete payment. Your reservation is immediately locked in."
  },
  {
    q: "Can I cancel or reschedule my bookings?",
    a: "Yes, you can cancel any pending or upcoming confirmed booking directly from your User Dashboard up to 24 hours before the reservation starts. Cancelled paid bookings will be automatically refunded."
  },
  {
    q: "What amenities are included with my desk?",
    a: "All bookings include high-speed enterprise Wi-Fi, comfortable ergonomic seating, power ports, and access to communal cafe areas. Specific workspaces include projection displays, Soundproofing, or lockable drawers."
  },
  {
    q: "Is there support available on-site?",
    a: "Absolutely. All locations feature full-time on-site space managers between 8:00 AM and 8:00 PM to help with technology integrations, printing services, or customized hospitality requests."
  },
  {
    q: "Can I tour a co-working space before booking?",
    a: "Yes, you can visit any of our properties during business hours for a guided walk-through. Please contact us via our Contact Form to schedule a visit."
  },
  {
    q: "Do you offer solutions for custom teams?",
    a: "Yes! Our Enterprise plans offer custom layout cabins, private dedicated wings, and isolated network setups. Reach out to our Sales team on the Contact page."
  }
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950 relative z-10 noise border-b border-gray-100 dark:border-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">Questions?</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden transition-all duration-250 shadow-sm"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center font-bold text-gray-900 dark:text-white text-base focus:outline-none"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp size={18} className="text-primary-500" /> : <ChevronDown size={18} className="text-gray-400" />}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
