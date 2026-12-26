import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Check,
  Compass,
  Copy,
  FileCode2,
  Globe,
  Layers,
  Lock,
  Search
} from 'lucide-react';
import SEO from '../components/SEO';
import { demosData } from '../data/demosData';

interface SitemapEntry {
  title: string;
  path: string;
  description: string;
  tag: string;
  external?: boolean;
  protected?: boolean;
}

interface SitemapGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  entries: SitemapEntry[];
}

const SITE_ORIGIN = 'https://executiveplans.antideploy.com';

const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    id: 'core',
    title: 'Core Studio & Brand',
    subtitle: 'Agency identity, capabilities stack, client wall, and inquiry desk',
    icon: <Compass className="w-4 h-4 text-[var(--crm-accent)]" />,
    entries: [
      {
        title: 'Home Overview',
        path: '/',
        tag: 'Entry',
        description: 'Main landing experience, studio ethos, featured plans, and executive showcase.'
      },
      {
        title: 'About Studio',
        path: '/about',
        tag: 'Agency',
        description: 'Story, philosophy, and founders Prince Mehra & Vishesh Nagar in Kota.'
      },
      {
        title: 'Skills & Architecture',
        path: '/skills',
        tag: 'Capabilities',
        description: 'Motion design, WebGL/3D engineering, full-stack systems, and UI/UX craft.'
      },
      {
        title: 'Client Showcase',
        path: '/clients',
        tag: 'Partners',
        description: 'Interactive 35-slot brand matrix showcasing organizations built for.'
      },
      {
        title: 'Contact & Project Inquiry',
        path: '/contact',
        tag: 'Direct Lead',
        description: 'Project scope, budget estimation, email dispatch, and CRM lead intake.'
      }
    ]
  },
  {
    id: 'services',
    title: 'Services & Pricing Plans',
    subtitle: 'Interactive tier calculators, add-ons, timelines, and FAQs',
    icon: <Layers className="w-4 h-4 text-[var(--crm-accent)]" />,
    entries: [
      {
        title: 'Websites & Digital Flagships',
        path: '/services/websites',
        tag: 'Service 01',
        description: 'Bespoke Awwwards-grade marketing websites, portals, and booking engines.'
      },
      {
        title: 'Mobile & Web Applications',
        path: '/services/applications',
        tag: 'Service 02',
        description: 'Cross-platform native/web SaaS products, custom dashboards, and APIs.'
      },
      {
        title: 'Growth & Brand Marketing',
        path: '/services/marketing',
        tag: 'Service 03',
        description: 'Monthly performance creatives, conversion funnels, and brand positioning.'
      }
    ]
  },
  {
    id: 'showcase',
    title: 'Work & Live Demos',
    subtitle: 'Curated client builds and interactive device-framed demo stages',
    icon: <Briefcase className="w-4 h-4 text-[var(--crm-accent)]" />,
    entries: [
      {
        title: 'Selected Case Studies',
        path: '/work',
        tag: 'Portfolio',
        description: 'Curated digital transformations across hospitality, healthcare, fintech, and real estate.'
      },
      {
        title: `Live Website Demos (${demosData.length}+ Sites)`,
        path: '/demos',
        tag: 'Interactive',
        description: 'Browse industry demos with live desktop/tablet/mobile previews or publish custom cards.'
      }
    ]
  },
  {
    id: 'crawlers',
    title: 'Search Engine & Operations',
    subtitle: 'XML/TXT indexing files and internal Executive CRM workspace',
    icon: <FileCode2 className="w-4 h-4 text-[var(--crm-accent)]" />,
    entries: [
      {
        title: 'Visual Site Map',
        path: '/sitemap',
        tag: 'HTML Index',
        description: 'Complete interactive directory of all public routes and search files.'
      },
      {
        title: 'XML Sitemap Feed',
        path: '/sitemap.xml',
        tag: 'XML',
        external: true,
        description: `Machine-readable sitemap for Google Search Console (${SITE_ORIGIN}/sitemap.xml).`
      },
      {
        title: 'Robots Crawler Directives',
        path: '/robots.txt',
        tag: 'TXT',
        external: true,
        description: 'Search engine allow rules and private path exclusions.'
      },
      {
        title: 'Executive Leads CRM',
        path: '/leads',
        tag: '2FA Protected',
        protected: true,
        description: 'Email-verified + passkey CRM pipeline synced with SQLite & Firebase RTDB (noindex).'
      }
    ]
  }
];

export default function SitemapPage() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SITEMAP_GROUPS;
    return SITEMAP_GROUPS.map((group) => ({
      ...group,
      entries: group.entries.filter(
        (entry) =>
          entry.title.toLowerCase().includes(q) ||
          entry.path.toLowerCase().includes(q) ||
          entry.description.toLowerCase().includes(q) ||
          entry.tag.toLowerCase().includes(q)
      )
    })).filter((group) => group.entries.length > 0);
  }, [query]);

  const totalVisible = useMemo(
    () => filteredGroups.reduce((acc, group) => acc + group.entries.length, 0),
    [filteredGroups]
  );

  const handleCopySitemapUrl = () => {
    if (!navigator.clipboard) return;
    void navigator.clipboard.writeText(`${SITE_ORIGIN}/sitemap.xml`).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-[var(--crm-bg)] text-[var(--crm-text)] pt-28 pb-24 px-5 sm:px-8 md:px-12 transition-colors duration-300">
      <SEO
        title="Site Map | Executive Plans"
        description="Complete architecture directory, service packages, interactive demo links, and XML sitemap index for Executive Plans."
      />

      <div className="max-w-[1320px] mx-auto">
        {/* Top Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--crm-muted)] hover:text-[var(--crm-text)] transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>
        </motion.div>

        {/* Hero Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="pb-10 mb-10 border-b border-[var(--crm-border)] flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--crm-surface)] border border-[var(--crm-border)] font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--crm-accent)] mb-4">
              <Globe className="w-3 h-3" />
              <span>{SITE_ORIGIN}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase">
              Site Map
            </h1>
            <p className="font-body text-sm md:text-base text-[var(--crm-muted)] mt-3 max-w-2xl leading-relaxed">
              Full route directory covering Executive Plans pages, service calculators, showcase demos,
              and search crawler endpoints.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--crm-surface)] hover:bg-[var(--crm-surface-elevated)] border border-[var(--crm-border)] font-mono text-xs font-semibold transition-colors"
            >
              <FileCode2 className="w-3.5 h-3.5 text-[var(--crm-accent)]" />
              <span>sitemap.xml</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--crm-muted)]" />
            </a>

            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--crm-surface)] hover:bg-[var(--crm-surface-elevated)] border border-[var(--crm-border)] font-mono text-xs font-semibold transition-colors"
            >
              <span>robots.txt</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--crm-muted)]" />
            </a>

            <button
              type="button"
              onClick={handleCopySitemapUrl}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--crm-accent)] text-[#080808] hover:brightness-110 font-mono text-xs font-bold transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied XML URL' : 'Copy Sitemap URL'}</span>
            </button>
          </div>
        </motion.div>

        {/* Search & Count Strip */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[var(--crm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter pages, routes, or XML feeds..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--crm-surface)] border border-[var(--crm-border)] focus:border-[var(--crm-accent)] text-sm font-body text-[var(--crm-text)] placeholder-[var(--crm-muted)] outline-none transition-colors"
            />
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--crm-muted)]">
            Showing <strong className="text-[var(--crm-text)]">{totalVisible}</strong> destinations
          </span>
        </div>

        {/* Route Groups */}
        {filteredGroups.length === 0 ? (
          <div className="rounded-2xl border border-[var(--crm-border)] bg-[var(--crm-surface)] p-12 text-center">
            <p className="font-display text-xl font-bold">No matching routes</p>
            <p className="font-body text-xs text-[var(--crm-muted)] mt-1">
              Clear your search filter to inspect all Executive Plans URLs.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredGroups.map((group) => (
              <section
                key={group.id}
                className="rounded-2xl border border-[var(--crm-border)] bg-[var(--crm-surface)] p-6 flex flex-col gap-5"
              >
                <div className="flex items-start gap-3 pb-4 border-b border-[var(--crm-border)]">
                  <div className="w-9 h-9 rounded-xl bg-[var(--crm-surface-elevated)] border border-[var(--crm-border)] flex items-center justify-center shrink-0">
                    {group.icon}
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold tracking-tight">{group.title}</h2>
                    <p className="font-body text-xs text-[var(--crm-muted)] mt-0.5">{group.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  {group.entries.map((entry) => {
                    const cardContent = (
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display text-base font-bold group-hover:text-[var(--crm-accent)] transition-colors">
                              {entry.title}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[9px] font-semibold uppercase tracking-wider border ${
                                entry.protected
                                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                                  : 'bg-[var(--crm-surface-elevated)] border-[var(--crm-border)] text-[var(--crm-muted)]'
                              }`}
                            >
                              {entry.protected && <Lock className="w-2.5 h-2.5" />}
                              {entry.tag}
                            </span>
                          </div>
                          <p className="font-mono text-[11px] text-[var(--crm-accent)] mt-0.5 truncate">
                            {entry.path}
                          </p>
                          <p className="font-body text-xs text-[var(--crm-muted)] mt-1 leading-relaxed">
                            {entry.description}
                          </p>
                        </div>

                        <ArrowUpRight className="w-4 h-4 text-[var(--crm-muted)] group-hover:text-[var(--crm-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                      </div>
                    );

                    const baseCardClass =
                      'group block rounded-xl border border-[var(--crm-border)] hover:border-[var(--crm-border-strong)] bg-[var(--crm-bg)]/60 hover:bg-[var(--crm-surface-elevated)]/60 p-3.5 transition-all';

                    return entry.external ? (
                      <a
                        key={entry.path}
                        href={entry.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={baseCardClass}
                      >
                        {cardContent}
                      </a>
                    ) : (
                      <Link key={entry.path} to={entry.path} className={baseCardClass}>
                        {cardContent}
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
