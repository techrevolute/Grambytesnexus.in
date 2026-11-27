import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { jobsService } from '../services/jobsService';
import { applicationsService } from '../services/applicationsService';
import { storageService } from '../services/storageService';
import { JobItem } from '../types';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2, Upload, AlertCircle } from 'lucide-react';
import { NetworkTopology, CAREERS_TOPOLOGY } from '../components/common/NetworkTopology';

export const CareersPage: React.FC = () => {
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDept, setSelectedDept] = useState<string>('All');

  // Application Modal state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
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
      try {
        const data = await jobsService.getAllJobs();
        setJobs(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const departments = ['All', 'Engineering', 'Product & Growth', 'Business Operations'];

  const filteredJobs = jobs.filter((j) => {
    if (selectedDept === 'All') return true;
    return j.department.toLowerCase() === selectedDept.toLowerCase();
  });

  const handleOpenApply = (job?: JobItem) => {
    setSelectedJob(job || null);
    setSubmitSuccess(false);
    setSubmitError(null);
    setIsApplyModalOpen(true);
  };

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
      // 1. Upload resume to private Supabase Storage 'resumes' bucket
      const uploadResult = await storageService.uploadFile({
        bucket: 'resumes',
        file: resumeFile,
        maxSizeMB: 10,
        allowedTypes: ['.pdf', '.doc', '.docx', 'application/pdf'],
      });

      // 2. Submit application into PostgreSQL database
      await applicationsService.submitApplication({
        job_id: selectedJob?.id || null,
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

  return (
    <>
      <SEO
        title="Careers & Talent Associate Track | GramBytes Nexus"
        description="Join GramBytes Nexus. Explore open engineering, product, and leadership positions, or apply for our flagship associate track."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="section-label mb-2">Build With Us</p>
            <div className="accent-dot mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              Careers at GramBytes Nexus
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are on a mission to democratize technology leadership and build enduring systems
              from non-metro hubs. Explore open opportunities or join our associate track.
            </p>
          </div>

          {/* Interactive Talent Architecture Topology */}
          <div className="max-w-4xl mx-auto mb-16">
            <NetworkTopology {...CAREERS_TOPOLOGY} height={380} />
          </div>

          {/* Associate track banner */}
          <div className="mb-16 bg-gradient-to-r from-primary via-navy-deep to-primary text-white p-8 sm:p-12 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="max-w-3xl space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-sky">
                FLAGSHIP TALENT PROGRAM
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                The Product Engineer Associate Track
              </h2>
              <p className="text-sm text-gray-200 leading-relaxed">
                Designed for ambitious recent graduates and junior builders from regional
                institutions. You work directly alongside senior software architects on live
                production platforms from Day 1.
              </p>
              <div className="pt-2">
                <Button
                  variant="accent"
                  onClick={() => handleOpenApply(jobs.find(j => j.slug === 'junior-product-engineer'))}
                  className="gap-2"
                >
                  <span>Apply for Associate Track</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Department Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`text-xs font-medium px-4 py-2 rounded-full transition-all ${
                    selectedDept === dept
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            <Button variant="outline" size="sm" onClick={() => handleOpenApply()}>
              General Application
            </Button>
          </div>

          {/* Job Listings */}
          {loading ? (
            <LoadingSpinner />
          ) : filteredJobs.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-border rounded-xl">
              <p className="text-muted-foreground">No active vacancies in this department currently.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <Card
                  key={job.id}
                  hoverable
                  className="p-6 sm:p-8 bg-card border border-border flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{job.department}</Badge>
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
                    </div>

                    <h3 className="text-xl font-bold text-foreground">
                      <Link to={`/careers/${job.slug}`} className="hover:text-accent transition-colors">
                        {job.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-muted-foreground max-w-2xl line-clamp-2">
                      {job.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Link to={`/careers/${job.slug}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>
                    <Button size="sm" onClick={() => handleOpenApply(job)} className="gap-1.5">
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Application Submission Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title={selectedJob ? `Apply: ${selectedJob.title}` : 'General Career Application'}
        maxWidth="lg"
      >
        {submitSuccess ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Application Received!</h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Thank you for applying to GramBytes Nexus. Your application and resume have been securely
              stored in our candidate database. Our talent team will review your credentials and be
              in touch soon.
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
                  placeholder="e.g. 0-1 Year / Fresher"
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Primary Skills & Tech
                </label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="e.g. React, TypeScript, Python"
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Cover Note / Why GramBytes Nexus?
              </label>
              <textarea
                rows={3}
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                placeholder="Briefly introduce yourself and what excites you about building institutional tech..."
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
                  id="resume-upload"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="resume-upload" className="cursor-pointer flex flex-col items-center">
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
