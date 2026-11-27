import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Button } from '../components/common/Button';
import { ArrowLeft, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEO title="404 - Page Not Found | GramBytes Nexus" />
      <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 text-center">
        <div className="max-w-md space-y-6">
          <div className="text-8xl font-black text-primary/20 tracking-tighter">404</div>
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
            Page Not Located
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The link you accessed does not correspond to an active module within the GramBytes Nexus
            infrastructure ecosystem.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link to="/">
              <Button className="gap-2">
                <Home className="w-4 h-4" />
                <span>Return to Homepage</span>
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span>View Capabilities</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
