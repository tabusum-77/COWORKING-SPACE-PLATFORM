import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { HelpCircle, ChevronDown, ChevronUp, Search, Mail, Phone } from 'lucide-react';

const faqData = [
  { q: 'How to book a workspace?', a: 'Navigate to Browse Workspaces, select your preferred space, choose dates and seats, then proceed to payment. Once paid, your booking is submitted for admin approval.' },
  { q: 'How to cancel a booking?', a: 'Go to My Bookings, find the booking you want to cancel, and click the Cancel button. Cancellations are allowed for Pending bookings. Refunds for paid bookings are processed automatically.' },
  { q: 'What payment methods are accepted?', a: 'We accept UPI (GPay, PhonePe, Paytm), Credit Cards (Visa, MasterCard, RuPay), Debit Cards, Net Banking (all major banks), and Wallets (Paytm, Mobikwik).' },
  { q: 'How to get a refund?', a: 'When you cancel a paid booking, the refund is processed automatically and reflected in your payment history. Refunds typically take 5-7 business days to appear in your account.' },
  { q: 'How to contact support?', a: 'You can reach our support team via email at support@alphaspacex.com or call us at +91 99999 99999. Our team responds within 2 business hours.' },
  { q: 'What are the workspace categories?', a: 'We offer Open Desks (hot desks), Private Cabins, Meeting Rooms, Conference Halls, Event Spaces, and Premium Lounges — each designed for different working styles.' },
  { q: 'How does the rating system work?', a: 'After completing a booking, you can rate the workspace from 1 to 5 stars and leave a detailed review. Ratings help other users make informed decisions.' },
  { q: 'Is there 24/7 access?', a: 'Yes! Our premium workspaces feature secure keycard access available 24/7, so you can work on your own schedule.' },
];

export default function HelpCenterPage() {
  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = faqData.filter(f => 
    f.q.toLowerCase().includes(search.toLowerCase()) || 
    f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <HelpCircle className="text-primary-500" size={28} />
            Help Center
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Find answers to common questions or reach out to our support team.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-xl">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for help..."
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl text-xs font-semibold text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden divide-y divide-gray-100 dark:divide-gray-800">
          {filtered.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors"
              >
                <span className="text-sm font-bold text-gray-900 dark:text-white pr-4">{faq.q}</span>
                {openIndex === i ? (
                  <ChevronUp size={18} className="text-primary-500 shrink-0" />
                ) : (
                  <ChevronDown size={18} className="text-gray-400 shrink-0" />
                )}
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 -mt-1">
                  <p className="text-xs font-medium text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-sm font-bold text-gray-500">No matching results found.</p>
            </div>
          )}
        </div>

        {/* Contact Support */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-950 dark:text-white mb-4">Still need help?</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800/40 rounded-2xl flex-1">
              <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950/30 flex items-center justify-center">
                <Mail size={18} className="text-primary-600" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-gray-950 dark:text-white">Email Support</p>
                <p className="text-[11px] text-gray-500 mt-0.5">support@alphaspacex.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800/40 rounded-2xl flex-1">
              <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950/30 flex items-center justify-center">
                <Phone size={18} className="text-primary-600" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-gray-950 dark:text-white">Phone Support</p>
                <p className="text-[11px] text-gray-500 mt-0.5">+91 99999 99999</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
