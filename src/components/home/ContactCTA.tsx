import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquareQuote } from 'lucide-react';
import { Button } from '../common/Button';

export const ContactCTA: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-navy-deep via-navy-mid to-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#0d80f215_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-sky text-xs font-semibold uppercase tracking-wider">
          <MessageSquareQuote className="w-4 h-4" />
          <span>Our Guiding Philosophy</span>
        </div>

        <blockquote className="text-xl sm:text-2xl lg:text-3xl font-medium text-white/95 leading-relaxed max-w-4xl mx-auto italic font-serif">
          "GramBytes Nexus was born from a belief that talent should never be defined by geography.
          We build systems so ideas from underserved regions don't just emerge — they endure, scale,
          and lead."
        </blockquote>

        <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
          Ready to partner on an institutional transformation, co-build enterprise SaaS, or empower
          regional talent pipelines? Let's connect today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link to="/contact">
            <Button variant="accent" size="lg" className="w-full sm:w-auto gap-2">
              <span>Initiate a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link to="/services">
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/20 hover:bg-white/10">
              Browse Solutions Portfolio
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
