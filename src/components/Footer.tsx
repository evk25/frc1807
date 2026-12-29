import { Link } from 'react-router-dom';
import { Github, Mail, MapPin, ExternalLink } from 'lucide-react';
import { assetUrl } from '../lib/assets';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4">
              <img
                src={assetUrl('/brand/logo-dark-bg.png')}
                alt="Redbird Robotics Team 1807"
                className="h-12 w-auto object-contain"
              />
              <div>
                <div className="font-wordmark text-lg text-white">
                  REDBIRD <span className="text-[#FB0102]">ROBOTICS</span>
                </div>
                <div className="font-display text-xs tracking-[0.2em] text-zinc-400">
                  FRC TEAM 1807 · EST. 2006
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              FIRST Robotics Competition Team 1807, representing Allentown High School
              (Upper Freehold Regional School District) in Allentown, New Jersey.
              Engineering student leaders under our motto:{' '}
              <span className="font-semibold text-white">Simple. Robust. Reliable.</span>
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <a
                href="mailto:1807frc@gmail.com"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#FB0102]" />
                1807frc@gmail.com
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#B54B4B]" />
                27 High St · Allentown, NJ 08501
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-xs tracking-[0.18em] text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/robots" className="transition hover:text-white">
                  Robots
                </Link>
              </li>
              <li>
                <Link to="/membership" className="transition hover:text-white">
                  Membership
                </Link>
              </li>
              <li>
                <Link to="/impact" className="transition hover:text-white">
                  Impact &amp; Outreach
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition hover:text-white">
                  Team Blog
                </Link>
              </li>
              <li>
                <Link to="/donate" className="font-medium text-[#FB0102] hover:underline">
                  Donate &amp; Sponsors
                </Link>
              </li>
            </ul>
          </div>

          {/* External & FIRST Links */}
          <div>
            <h3 className="font-display text-xs tracking-[0.18em] text-white uppercase">
              Engineering &amp; Media
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/AllentownRobotics"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub (AllentownRobotics)
                </a>
              </li>
              <li>
                <a
                  href="https://www.thebluealliance.com/team/1807"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  The Blue Alliance — 1807
                </a>
              </li>
              <li>
                <a
                  href="https://www.flickr.com/photos/202827720@N06/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Flickr Photo Gallery
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/frc1807/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Instagram (@frc1807)
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/frc1807"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  X (@frc1807)
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/frc1807/home/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  LinkedIn (Alumni &amp; Network)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Redbird Robotics Team 1807. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>501(c)(3) donations via the UFRSD Booster Club</span>
            <span>·</span>
            <Link to="/demo" className="text-zinc-500 transition hover:text-zinc-300">
              CMS Demo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
