'use client';

import { useState } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setSubmitStatus('success');
      setEmail('');
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
      <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-brand-plum mb-3 sm:mb-4">Get new drop alerts</h3>
      <p className="text-brand-plum/70 mb-6 sm:mb-8 max-w-lg mx-auto text-sm sm:text-base">
        Be first to hear when new styles land in Lapaz.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto w-full">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          className="flex-1 boutique-input !py-3.5 text-center sm:text-left w-full"
        />
        <button type="submit" disabled={isSubmitting} className="boutique-btn-primary disabled:opacity-70 !w-full sm:!w-auto !justify-center">
          {isSubmitting ? 'Joining…' : 'Join'}
        </button>
      </form>
      {submitStatus === 'success' && (
        <p className="mt-4 text-sm text-brand-sage font-medium">Welcome to the community!</p>
      )}
    </div>
  );
}
