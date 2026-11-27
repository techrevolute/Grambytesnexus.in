import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-deep text-white/90 border-t border-navy-mid pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/grambytes-logo.png"
                alt="GramBytes Nexus"
                className="h-10 w-auto brightness-200"
              />
              <span className="text-xl font-bold tracking-tight text-white">
                GramBytes <span className="text-sky font-extrabold">Nexus</span>
              </span>
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              GramBytes Nexus Pvt. Ltd. builds AI-driven enterprise SaaS platforms, institutional
              innovation infrastructure, and scalable digital ecosystems designed for enterprises,
              governments, and academic partners.
            </p>
            <div className="pt-2 text-xs text-sky font-mono font-medium tracking-wide">
              DEMOCRATIZING INSTITUTIONAL INNOVATION
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Solutions & Products
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Flagship Products
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  IT & Custom Software
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Data & AI Automation
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Web & Cloud Portals
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Document Vaulting & Verification
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/ecosystem" className="hover:text-white transition-colors">
                  Architecture Blueprint
                </Link>
              </li>
              <li>
                <Link to="/talent-programs" className="hover:text-white transition-colors">
                  Talent Infrastructure & AptiQuest
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Deployments & Case Studies
                </Link>
              </li>
              <li>
                <Link to="/investors" className="hover:text-white transition-colors">
                  Investor Relations
                </Link>
              </li>
              <li>
                <Link to="/media" className="hover:text-white transition-colors">
                  Press Room & Media Kit
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white transition-colors">
                  Careers & Associate Track
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Connect
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky shrink-0 mt-1" />
                <span>Headquarters, Innovation Corridor, Nashik, MH, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky shrink-0" />
                <a href="mailto:hr@grambytesnexus.in" className="hover:text-white transition-colors">
                  hr@grambytesnexus.in
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky shrink-0" />
                <a href="tel:+919404905336" className="hover:text-white transition-colors">
                  +91 9404905336
                </a>
              </li>
              <li className="pt-2">
                <Link
                  to="/admin/login"
                  className="inline-flex items-center gap-1.5 text-xs text-sky hover:underline"
                >
                  <span>Admin Management</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-navy-mid flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            © {new Date().getFullYear()} GramBytes Nexus Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/admin" className="hover:text-white transition-colors">
              System Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
