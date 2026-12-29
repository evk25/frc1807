import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { assetUrl } from '../lib/assets';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/robots', label: 'Robots' },
  { to: '/membership', label: 'Membership' },
  { to: '/impact', label: 'Impact' },
  { to: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0e0e0e]/95 backdrop-blur-sm">
      <div className="container-editorial flex h-[72px] items-center justify-between gap-4">
        {/* Official Brand Lockup */}
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-3 py-1"
          onClick={() => setOpen(false)}
        >
          <img
            src={assetUrl('/brand/logo-dark-bg.png')}
            alt="Redbird Robotics Team 1807 Official Logo"
            className="h-9 w-auto shrink-0 object-contain transition-opacity group-hover:opacity-85 sm:h-10"
          />
          <div className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-wordmark text-base tracking-wider text-white sm:text-lg">
              REDBIRD <span className="text-[#FB0102]">ROBOTICS</span>
            </span>
            <span className="mt-1 truncate text-[10px] font-semibold tracking-[0.2em] text-zinc-400 uppercase">
              FRC Team 1807
            </span>
          </div>
        </Link>

        {/* Desktop Nav — clean, restrained, Team 254 rhythm */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] bg-[#FB0102]" />
                  )}
                </>
              )}
            </NavLink>
          ))}

          <Link
            to="/donate"
            className="ml-4 inline-flex min-h-[38px] items-center border border-[#FB0102] bg-[#FB0102] px-4 py-1.5 text-xs font-bold tracking-[0.1em] text-white uppercase transition hover:bg-transparent hover:text-white"
          >
            Donate
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-zinc-200 transition hover:border-white/40 hover:text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-[#0e0e0e] px-4 pt-3 pb-6 md:hidden">
          <div className="flex flex-col">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `border-b border-white/10 px-3 py-3.5 text-sm font-medium ${
                    isActive
                      ? 'border-l-2 border-l-[#FB0102] text-white'
                      : 'text-zinc-300 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/donate"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 w-full"
            >
              Sponsor &amp; Donate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
