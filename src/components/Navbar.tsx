import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { assetUrl } from '../lib/assets';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/robots', label: 'Robots' },
  { to: '/membership', label: 'Membership' },
  { to: '/impact', label: 'Impact' },
  { to: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Official Brand Lockup — Primary Dark-BG Logo with clear space */}
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 py-1.5 sm:gap-3.5"
          onClick={() => setOpen(false)}
        >
          <img
            src={assetUrl('/brand/logo-dark-bg.png')}
            alt="Redbird Robotics Team 1807 Official Logo"
            className="h-9 w-auto shrink-0 object-contain transition-opacity group-hover:opacity-90 sm:h-11"
          />
          <div className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-wordmark text-base tracking-wider text-white sm:text-xl">
              REDBIRD <span className="text-[#FB0102]">ROBOTICS</span>
            </span>
            <span className="mt-1 truncate font-display text-[9px] tracking-[0.2em] text-zinc-400 sm:text-[10px]">
              FRC TEAM 1807
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute right-4 bottom-0 left-4 h-0.5 bg-[#FB0102]" />
                  )}
                </>
              )}
            </NavLink>
          ))}

          <Link
            to="/donate"
            className="ml-4 inline-flex items-center gap-2 rounded-sm bg-[#FB0102] px-5 py-2.5 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-[#d80102]"
          >
            <Heart className="h-4 w-4 fill-white/20" />
            Donate
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-sm border border-white/15 p-2 text-zinc-200 hover:border-white/40 hover:text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-black px-4 pt-3 pb-6 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-sm px-3 py-3 text-base font-medium ${
                    isActive
                      ? 'border-l-2 border-[#FB0102] bg-white/10 text-white'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/donate"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-sm bg-[#FB0102] px-5 py-3 text-sm font-bold tracking-wider text-white uppercase"
            >
              <Heart className="h-4 w-4" />
              Sponsor &amp; Donate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
