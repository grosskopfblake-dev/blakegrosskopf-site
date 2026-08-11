/* Central site configuration. Edit here to change nav, contact, or certs sitewide. */
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

/**
 * Append a short content hash of a file in public/ as a `?v=` query, so the URL
 * changes automatically whenever the file changes — busting browser/CDN caches
 * on every deploy. Falls back to the plain path if the file isn't present at
 * build time (e.g. before the PDF is added). Runs once per build in Node.
 */
function versioned(publicPath: string): string {
  try {
    const abs = new URL('../../public' + publicPath, import.meta.url);
    const hash = createHash('sha256').update(readFileSync(abs)).digest('hex').slice(0, 8);
    return `${publicPath}?v=${hash}`;
  } catch {
    return publicPath;
  }
}

export const site = {
  name: 'Blake Grosskopf',
  domain: 'blakegrosskopf.com',
  url: 'https://blakegrosskopf.com',
  role: 'Offensive Security Researcher',
  tagline: 'I build cloud and enterprise labs, break them end to end, and write the defense that stops me.',
  description:
    'Aspiring red teamer, currently shadowing a red team. I build cloud and enterprise labs from scratch, break them end to end, and write the detections and defenses that stop the attack.',
  pitch:
    "I'm an aspiring red teamer, currently shadowing a red team while I build and break my own labs. I stand up cloud and enterprise environments from scratch, get in from the outside, and push through to full control, then write the defense that would have stopped me.",
  email: 'blake.grosskopf@gmail.com',
  socials: {
    github: 'https://github.com/grosskopfblake-dev',
    githubHandle: 'grosskopfblake-dev',
    linkedin: 'https://www.linkedin.com/in/blakegrosskopf/',
    linkedinHandle: 'in/blakegrosskopf',
  },
  // Resume PDF — drop the file at public/blake-grosskopf-resume.pdf to enable the download.
  // versioned() appends a content hash so updating the PDF auto-busts caches.
  resume: versioned('/blake-grosskopf-resume.pdf'),
  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Writing', href: '/writing/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  // Cert spine, in the order I'm working it: held → active → target.
  certs: [
    { id: 'SC-900', name: 'Security, Compliance & Identity Fundamentals', state: 'held' as const },
    { id: 'CARTP', name: 'Cloud Attack & Red Team Professional', state: 'active' as const },
    { id: 'SC-500', name: 'Cloud & AI Security Engineer', state: 'target' as const },
    { id: 'PNPT', name: 'Practical Network Penetration Tester', state: 'target' as const },
  ],
};

export type Cert = (typeof site.certs)[number];
