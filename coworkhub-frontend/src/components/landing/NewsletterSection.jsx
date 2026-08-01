import React, { useState } from 'react';
import { Mail, ShieldCheck } from 'lucide-react';
import Button from '../common/Button';
import toast from 'react-hot-toast';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success('Successfully subscribed to Alpha SpaceX updates! ✉️');
      setEmail('');
      setLoading(false);
    }, 1000);
  };

  return (
    <section className="py-24 bg-[#0B1F44] text-white relative z-10 noise border-t border-gray-800">
      {/* Glow blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="flex flex-col items-center gap-5 max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-primary-400 mb-2 border border-white/10">
            <Mail size={22} />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
            Join Our Weekly Newsletter
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed font-medium">
            Get exclusive invites to local startup technology mixers, venture panels, and early member discount codes for our workspaces.
          </p>

          <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row gap-3 mt-6">
            <input
              type="email"
              required
              placeholder="Enter your work email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-grow px-5 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 font-semibold"
            />
            <Button type="submit" isLoading={loading} className="shrink-0 py-4 px-8 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold">
              Subscribe
            </Button>
          </form>

          <span className="text-[10px] text-gray-450 font-semibold flex items-center gap-1.5 mt-2">
            <ShieldCheck size={14} className="text-green-500" />
            Zero spam. Unsubscribe at any time with a single click.
          </span>
        </div>
      </div>
    </section>
  );
}
