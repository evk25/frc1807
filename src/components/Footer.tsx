import { Link } from 'react-router-dom';
import { assetUrl } from '../lib/assets';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111111] text-zinc-400">
      <div className="container-editorial py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-3.5">
              <img
                src={assetUrl('/brand/logo-dark-bg.png')}
                alt="Redbird Robotics Team 1807"
                className="h-11 w-auto object-contain"
              />
              <div>
                <div className="font-wordmark text-lg text-white">
                  REDBIRD <span className="text-[#FB0102]">ROBOTICS</span>
                </div>
                <div className="text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                  FRC Team 1807 · Est. 2006
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              FIRST Robotics Competition Team 1807 at Allentown High School (Upper Freehold
              Regional School District) in Allentown, New Jersey. Guided by our motto:{' '}
              <span className="font-medium text-white">Simple. Robust. Reliable.</span>
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
              <a href="mailto:1807frc@gmail.com" className="text-zinc-300 transition hover:text-white">
                1807frc@gmail.com
              </a>
              <span className="text-zinc-600">·</span>
              <span>27 High St, Allentown, NJ 08501</span>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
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
                <Link to="/donate" className="font-medium text-white transition hover:text-[#FB0102]">
                  Donate &amp; Sponsors
                </Link>
              </li>
            </ul>
          </div>

          {/* External & Community */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/AllentownRobotics"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  GitHub (AllentownRobotics)
                </a>
              </li>
              <li>
                <a
                  href="https://www.thebluealliance.com/team/1807"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  The Blue Alliance
                </a>
              </li>
              <li>
                <a
                  href="https://www.flickr.com/photos/202827720@N06/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  Flickr Photo Archive
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/frc1807/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  Instagram (@frc1807)
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/frc1807"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  X (@frc1807)
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/frc1807/home/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  LinkedIn (Alumni Network)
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
