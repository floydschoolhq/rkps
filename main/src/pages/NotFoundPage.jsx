import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/ui/PageHero';

/** Shown for any URL that does not match a route. */
export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen">
      <PageHero
        crumbs={[{ label: 'Page Not Found' }]}
        kicker="Error 404"
        title="Page"
        accent="Not Found"
        subtitle={`We could not find a page at "${pathname}". It may have moved, or the link may be mistyped.`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/" className="btn-sas">
            Go to Home Page <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/contact" className="btn-sas-ghost">Contact Us</Link>
        </div>
      </PageHero>
    </div>
  );
}
