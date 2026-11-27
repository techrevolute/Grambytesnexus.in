import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { jobsService } from '../services/jobsService';
import { applicationsService } from '../services/applicationsService';
import { storageService } from '../services/storageService';
import { JobItem } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';
import { ArrowLeft, MapPin, Clock, Briefcase, Calendar, CheckCircle2, Upload, AlertCircle } from 'lucide-react';

export const JobDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [job, setJob] = useState<JobItem | null>(null);
  const [loading, setLoading] = useState(true);

  // Application Modal state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    skills: '',
    coverLetter: '',
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    async function load() {
      if (slug) {
        try {
          const item = await jobsService.getJobBySlug(slug);
          setJob(item);
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      }
    }
    load();
  }, [slug]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        storageService.validateFile(file, 10, ['.pdf', '.doc', '.docx', 'application/pdf']);
        setResumeFile(file);
        setSubmitError(null);
      } catch (err: any) {
        setSubmitError(err.message);
        setResumeFile(null);
      }
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!formData.fullName || !formData.email || !formData.phone) {
      setSubmitError('Please fill in your name, email, and phone number.');
      return;
    }

    if (!resumeFile) {
      setSubmitError('Please upload your resume (PDF or DOC, max 10MB).');
      return;
    }

    setIsSubmitting(true);
    try {
      const uploadResult = await storageService.uploadFile({
        bucket: 'resumes',
        file: resumeFile,
        maxSizeMB: 10,
        allowedTypes: ['.pdf', '.doc', '.docx', 'application/pdf'],
      });

      await applicationsService.submitApplication({
        job_id: job?.id || null,
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        experience: formData.experience,
        skills: formData.skills,
        cover_letter: formData.coverLetter,
        resume_path: uploadResult.path,
      });

      setSubmitSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        experience: '',
        skills: '',
        coverLetter: '',
      });
      setResumeFile(null);
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="py-24"><LoadingSpinner size="lg" /></div>;

  if (!job) {
    return (
      <div className="py-24 text-center max-w-lg mx-auto px-4">
        <h2 className="text-2xl font-bold text-foreground mb-4">Position Not Found</h2>
        <p className="text-muted-foreground mb-6">The requested position does not exist or has been closed.</p>
        <Link to="/careers">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Careers</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${job.title} | Careers at GramBytes Nexus`}
        description={job.description}
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Careers</span>
          </Link>

          {/* Job Header */}
          <div className="space-y-4 mb-12">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{job.department}</Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {job.location}
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {job.employment_type}
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5" />
                {job.experience}
              </span>
              {job.deadline && (
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Deadline: {job.deadline}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              {job.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {job.description}
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              {/* Responsibilities */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Key Responsibilities</h3>
                <div className="space-y-3">
                  {job.responsibilities.map((resp, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Required Experience & Qualifications</h3>
                <div className="space-y-3">
                  {job.requirements.map((req, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/40 border border-border">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div>
              <Card className="p-6 bg-card border-2 border-primary/20 sticky top-28 shadow-lg space-y-6">
                <div>
                  <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
                    APPLY NOW
                  </span>
                  <h4 className="text-xl font-bold text-foreground">
                    Ready to build scalable systems?
                  </h4>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    Submit your application directly through our encrypted candidate portal.
                  </p>
                </div>

                <Button
                  onClick={() => {
                    setSubmitSuccess(false);
                    setSubmitError(null);
                    setIsApplyModalOpen(true);
                  }}
                  className="w-full font-semibold"
                >
                  Apply For This Role
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title={`Apply: ${job.title}`}
        maxWidth="lg"
      >
        {submitSuccess ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Application Received!</h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Your application has been received and securely vaulted. Our engineering recruitment
              panel will evaluate your submission.
            </p>
            <Button onClick={() => setIsApplyModalOpen(false)} className="mt-4">
              Close Window
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmitApplication} className="space-y-4">
            {submitError && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Omkar Patil"
                className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="omkar@example.com"
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 9876543210"
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Years of Experience
                </label>
                <input
                  type="text"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  placeholder="e.g. 2 Years"
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Primary Skills
                </label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="e.g. React, Node.js, SQL"
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Cover Note
              </label>
              <textarea
                rows={3}
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                placeholder="What interests you most about this role?"
                className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none resize-none"
              />
            </div>

            {/* Resume Upload */}
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Upload Resume / CV * (PDF, DOC up to 10MB)
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:bg-secondary/40 transition-colors">
                <input
                  type="file"
                  id="resume-detail-upload"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="resume-detail-upload" className="cursor-pointer flex flex-col items-center">
                  <Upload className="w-6 h-6 text-accent mb-2" />
                  <span className="text-xs font-medium text-foreground">
                    {resumeFile ? resumeFile.name : 'Click to select PDF or DOC file'}
                  </span>
                  <span className="text-[10px] text-muted-foreground mt-0.5">
                    {resumeFile
                      ? `${(resumeFile.size / (1024 * 1024)).toFixed(2)} MB • Ready to submit`
                      : 'Encrypted & securely stored in private storage'}
                  </span>
                </label>
              </div>
            </div>

            <div className="pt-2">
              <Button type="submit" isLoading={isSubmitting} className="w-full">
                Submit Job Application
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
};
