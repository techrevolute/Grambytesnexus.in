import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title = 'GramBytes Nexus | Institutional Innovation Infrastructure & B2B Solutions',
  description = 'GramBytes Nexus builds AI-driven enterprise SaaS, institutional innovation infrastructure, talent development programs, and scalable digital transformation solutions.',
  keywords = 'GramBytes Nexus, Enterprise SaaS, AI Solutions, Software Development, Data Analytics, CivicTech, AgriTech, GovTech, IT Consulting',
}) => {
  useEffect(() => {
    document.title = title.includes('GramBytes') ? title : `${title} | GramBytes Nexus`;
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    let metaKw = document.querySelector('meta[name="keywords"]');
    if (!metaKw) {
      metaKw = document.createElement('meta');
      metaKw.setAttribute('name', 'keywords');
      document.head.appendChild(metaKw);
    }
    metaKw.setAttribute('content', keywords);
  }, [title, description, keywords]);

  return null;
};
