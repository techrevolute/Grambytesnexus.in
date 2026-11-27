import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { inquiriesService, getWhatsAppUrl, getEmailMailtoUrl, COMPANY_CONTACT } from '../services/inquiriesService';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Mail, Phone, MapPin, Clock, CheckCircle2, AlertCircle, Send, MessageCircle, ExternalLink, Sparkles } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const prefilledService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    serviceInterested: prefilledService,
    subject: '',
    message: '',
  });

  const [autoOpenWhatsApp, setAutoOpenWhatsApp] = useState(true);
  const [submissionResult, setSubmissionResult] = useState<{
    whatsappUrl: string;
    emailMailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({
        ...prev,
        serviceInterested: prefilledService,
        subject: `Inquiry regarding ${prefilledService}`,
      }));
    }
  }, [prefilledService]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const servicesList = [
    'IT Solutions & Software Development',
    'Website Development',
    'Web Application Development',
    'Custom Software Development',
    'Data Analytics & Visualization',
    'Data Cleaning & Processing',
    'Business Process Support',
    'Data Entry & Management',
    'AI Automation',
    'Document Verification & Management',
    'Business Intelligence & Reporting',
    'Institutional Partnership / AI Lab',
    'Other Technology Solutions',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!formData.subject.trim()) {
      setErrorMessage('Please specify an inquiry subject.');
      return;
    }

    if (!formData.message.trim() || formData.message.length < 10) {
      setErrorMessage('Please enter a detailed message (at least 10 characters).');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await inquiriesService.submitInquiry({
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone || null,
        company_name: formData.companyName || null,
        service_interested: formData.serviceInterested || null,
        subject: formData.subject,
        message: formData.message,
      });

      setSubmissionResult({
        whatsappUrl: result.whatsappUrl,
        emailMailtoUrl: result.emailMailtoUrl,
      });

      setSubmitSuccess(true);

      // Auto-open WhatsApp chat if option enabled
      if (autoOpenWhatsApp && result.whatsappUrl) {
        window.open(result.whatsappUrl, '_blank');
      }

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        companyName: '',
        serviceInterested: '',
        subject: '',
        message: '',
      });
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit inquiry. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInstantWhatsAppChat = () => {
    const directUrl = getWhatsAppUrl({
      full_name: formData.fullName || 'Prospective Client',
      email: formData.email || '',
      phone: formData.phone || '',
      company_name: formData.companyName || '',
      service_interested: formData.serviceInterested || 'General Inquiry',
      subject: formData.subject || 'Direct Inquiry via Website',
      message: formData.message || 'Hello GramBytes Nexus team, I would like to inquire about your enterprise software services.',
    });
    window.open(directUrl, '_blank');
  };

  return (
    <>
      <SEO
        title="Contact Us & Consultation | GramBytes Nexus"
        description="Connect with GramBytes Nexus. Request enterprise software consultation, propose institutional partnerships, or visit our office."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="section-label mb-2">Get in Touch</p>
            <div className="accent-dot mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              Partner With GramBytes Nexus
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you represent an educational institution, civic authority, or enterprise,
              our team is ready to design and deliver high-impact digital solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Details & Office */}
            <div className="lg:col-span-5 space-y-8">
              <Card className="p-8 bg-card border border-border space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Direct Contact Channels</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Our leadership and client relations teams typically respond within 24 business hours.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-3 rounded-lg bg-secondary/50">
                    <div className="p-2 rounded-md bg-accent/10 text-accent shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase text-muted-foreground">General & Enterprise</div>
                      <a href="mailto:hr@grambytesnexus.in" className="text-sm font-medium text-foreground hover:text-accent">
                        hr@grambytesnexus.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-3 rounded-lg bg-secondary/50">
                    <div className="p-2 rounded-md bg-accent/10 text-accent shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase text-muted-foreground">Telephone Support</div>
                      <a href="tel:+919404905336" className="text-sm font-medium text-foreground hover:text-accent">
                        +91 9404905336
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-3 rounded-lg bg-secondary/50">
                    <div className="p-2 rounded-md bg-accent/10 text-accent shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase text-muted-foreground">Registered Headquarters</div>
                      <p className="text-sm text-foreground">
                        GramBytes Nexus Pvt. Ltd.<br />
                        Innovation Corridor, Nashik, Maharashtra, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-3 rounded-lg bg-secondary/50">
                    <div className="p-2 rounded-md bg-accent/10 text-accent shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase text-muted-foreground">Operating Schedule</div>
                      <p className="text-sm text-foreground">Monday – Friday: 9:00 AM – 6:00 PM IST</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Security pledge */}
              <div className="p-6 rounded-xl bg-navy-deep text-white text-xs leading-relaxed space-y-2">
                <span className="font-semibold text-sky uppercase tracking-wide block">Data Privacy Guarantee</span>
                <p className="text-gray-300">
                  All messages and corporate inquiries submitted through this portal are encrypted
                  and strictly isolated under Row Level Security. We never sell or share client information.
                </p>
              </div>
            </div>

            {/* Inquiries Form */}
            <div className="lg:col-span-7">
              <Card className="p-8 sm:p-10 bg-card border border-border shadow-sm">
                {submitSuccess ? (
                  <div className="text-center py-6 space-y-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>

                    <div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-2">
                        Inquiry Dispatched Successfully!
                      </h2>
                      <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out to GramBytes Nexus. Your inquiry has been secured in our system and forwarded to the team.
                      </p>
                    </div>

                    {/* Dual Channel Notification Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto text-left">
                      <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/70">
                        <div className="flex items-center gap-2 text-xs font-bold text-blue-900 mb-1">
                          <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                          <span>Email Dispatched</span>
                        </div>
                        <p className="text-xs text-blue-800 leading-relaxed">
                          Routed directly to <strong>{COMPANY_CONTACT.email}</strong>
                        </p>
                      </div>

                      <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/70">
                        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 mb-1">
                          <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>WhatsApp Ready</span>
                        </div>
                        <p className="text-xs text-emerald-800 leading-relaxed">
                          Pre-formatted for <strong>{COMPANY_CONTACT.phoneDisplay}</strong>
                        </p>
                      </div>
                    </div>

                    {/* Interactive Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-lg mx-auto">
                      {submissionResult?.whatsappUrl && (
                        <a
                          href={submissionResult.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full sm:w-auto flex-1"
                        >
                          <button
                            type="button"
                            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] shadow-sm transition-all"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>Open WhatsApp (+91 9404905336)</span>
                          </button>
                        </a>
                      )}

                      {submissionResult?.emailMailtoUrl && (
                        <a
                          href={submissionResult.emailMailtoUrl}
                          className="w-full sm:w-auto"
                        >
                          <Button variant="outline" size="lg" className="w-full gap-2 text-xs">
                            <Mail className="w-3.5 h-3.5" />
                            <span>Open Mail App</span>
                          </Button>
                        </a>
                      )}
                    </div>

                    <div className="pt-2">
                      <Button
                        onClick={() => {
                          setSubmitSuccess(false);
                          setSubmissionResult(null);
                        }}
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        Submit Another Inquiry
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-2xl font-bold text-foreground">Send a Message</h3>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>WhatsApp & Email Active</span>
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        All inquiries are routed to <strong>{COMPANY_CONTACT.email}</strong> and instant WhatsApp <strong>{COMPANY_CONTACT.phoneDisplay}</strong>.
                      </p>
                    </div>

                    {errorMessage && (
                      <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Omkar Patil"
                          className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="omkar@institution.org"
                          className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Phone Number (WhatsApp)
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 9404905336"
                          className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Organization / Company Name
                        </label>
                        <input
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="e.g. Nashik Smart City / College"
                          className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Capability / Service of Interest
                        </label>
                        <select
                          value={formData.serviceInterested}
                          onChange={(e) => setFormData({ ...formData, serviceInterested: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                        >
                          <option value="">Select a capability...</option>
                          {servicesList.map((svc) => (
                            <option key={svc} value={svc}>
                              {svc}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Subject *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="e.g. Inquiring about AI Automation"
                          className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">
                        Detailed Project Requirements or Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your organization's goals, current challenges, target timelines, and expected deliverables..."
                        className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none resize-none"
                      />
                    </div>

                    {/* Auto open toggle */}
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-secondary/50 border border-border">
                      <input
                        type="checkbox"
                        id="autoOpenWhatsApp"
                        checked={autoOpenWhatsApp}
                        onChange={(e) => setAutoOpenWhatsApp(e.target.checked)}
                        className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-border"
                      />
                      <label htmlFor="autoOpenWhatsApp" className="text-xs text-foreground cursor-pointer select-none">
                        Automatically open WhatsApp chat (<strong>+91 9404905336</strong>) with pre-filled inquiry details upon submitting
                      </label>
                    </div>

                    {/* Submit and Direct WhatsApp Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <Button
                        type="submit"
                        isLoading={isSubmitting}
                        size="lg"
                        className="flex-1 gap-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Inquiry (Email & WhatsApp)</span>
                      </Button>

                      <button
                        type="button"
                        onClick={handleInstantWhatsAppChat}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] transition-all"
                        title="Chat instantly on WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Direct WhatsApp</span>
                      </button>
                    </div>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
