import React from 'react';

export const StatsSection: React.FC = () => {
  const stats = [
    { value: '500+', label: 'Registered Farmers Impacted' },
    { value: '12', label: 'Districts & Regional Clusters' },
    { value: '15,000+', label: 'Citizens Served via CivicTech' },
    { value: '99.8%', label: 'Infrastructure Uptime SLA' },
    { value: '2,000+', label: 'Talent Readiness Evaluations' },
    { value: '20+', label: 'Digitized Service Workflows' },
  ];

  return (
    <section className="py-16 bg-navy-deep text-white border-b border-navy-mid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center divide-y md:divide-y-0 divide-navy-mid/40">
          {stats.map((stat, i) => (
            <div key={i} className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-sky tracking-tight font-sans mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-300 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
