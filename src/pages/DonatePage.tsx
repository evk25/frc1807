import { useState } from 'react';
import {
  Heart,
  Check,
  Building2,
  User,
  Sparkles,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Handshake,
  Download,
  Landmark,
  Smartphone,
} from 'lucide-react';
import { loadInitialSponsors } from '../lib/markdown';
import PageHero from '../components/PageHero';
import { assetUrl } from '../lib/assets';

const sponsorSeasons = loadInitialSponsors();

interface Tier {
  id: string;
  name: string;
  range: string;
  highlight?: boolean;
  tagline: string;
  perks: string[];
}

/* Exact 2026-2027 Corporate Sponsorship Levels from Corporate Sponsor Packet 2026-2027.pdf */
const corporateTiers: Tier[] = [
  {
    id: 'bronze',
    name: 'Bronze Sponsor',
    range: '$1,000 – $2,999',
    tagline: 'Foundational partner supporting robot materials, parts, and student STEM growth.',
    perks: [
      'Your logo (with link) displayed on frc1807.org',
      'Your logo on team shirts worn at competitions & community events',
      'Your logo on our banner displayed at competitions',
      'Your information on all of our social media and presentations',
      'Announcements & coupons distributed to our families via email and social media',
      'VIP invite to all Team 1807 events',
    ],
  },
  {
    id: 'silver',
    name: 'Silver Sponsor',
    range: '$3,000 – $4,999',
    tagline: 'High-visibility robot branding, workshop access, and live robot demonstrations.',
    perks: [
      'All Bronze Sponsor benefits',
      'Your logo displayed directly on our competition robot',
      'Presentation and live robot demonstration at your business or choice event',
      'Guided tour of our Allentown High School robotics workshop',
    ],
  },
  {
    id: 'gold',
    name: 'Gold Sponsor',
    range: '$5,000+',
    highlight: true,
    tagline: 'Premier partnership fueling championship competition, equipment, and outreach.',
    perks: [
      'All Silver and Bronze Sponsor benefits',
      'LARGE print of your logo on team shirts worn at competitions',
      'LARGE print of your logo on our competition robot',
      'LARGE print of your logo on our competition pit banner',
      'Coordinated STEM Day activities at your business (great for Take Your Child to Work Day)',
    ],
  },
];

const presetDonations = [
  { amount: 25, impact: 'Fasteners, rivets & polycarbonate stock for prototyping' },
  { amount: 50, impact: 'Safety glasses & shop supplies for incoming rookie students' },
  { amount: 150, impact: '1 brushless competition motor or optical sensor assembly' },
  { amount: 500, impact: 'CNC aluminum billet & full drivetrain swerve gear set' },
  { amount: 1000, impact: 'Competition registration support & Bronze Sponsor recognition' },
];

export default function DonatePage() {
  const [mode, setMode] = useState<'corporate' | 'individual'>('corporate');
  const [selectedTier, setSelectedTier] = useState<string>('gold');
  const [donationAmount, setDonationAmount] = useState<number>(150);
  const [submitted, setSubmitted] = useState(false);
  const [orgName, setOrgName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [selectedSponsorYear, setSelectedSponsorYear] = useState<number>(
    sponsorSeasons[0]?.year ?? 2027
  );

  const activeImpact = presetDonations.reduce(
    (acc, item) => (donationAmount >= item.amount ? item : acc),
    presetDonations[0]
  );

  const activeSponsorSeason =
    sponsorSeasons.find((s) => s.year === selectedSponsorYear) ?? sponsorSeasons[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-zinc-900">
      {/* Full-bleed Photographic Hero */}
      <PageHero
        image="/images/team1807/wp_08.jpg"
        imageAlt="Redbird Robotics students with their robot and FIRST Mid-Atlantic championship banners"
        imagePosition="object-[center_35%]"
        title={
          <>
            SPONSOR &amp; <span className="text-[#FB0102]">DONATE</span>
          </>
        }
        subtitle={
          <>
            Your 501(c)(3) tax-deductible contribution empowers{' '}
            <strong className="text-white">45 Allentown High School students</strong>—funding our
            robot, competition fees, shop equipment, and community STEM outreach.
          </>
        }
        actions={
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="grid w-full max-w-md grid-cols-2 rounded-sm border border-white/25 bg-black/70 p-1 backdrop-blur-xs sm:inline-flex sm:w-auto sm:max-w-none">
              <button
                type="button"
                onClick={() => {
                  setMode('corporate');
                  setSubmitted(false);
                }}
                className={`inline-flex items-center justify-center gap-2 rounded-sm px-3 py-2.5 text-[11px] font-bold tracking-wider uppercase transition sm:px-5 sm:text-xs ${
                  mode === 'corporate'
                    ? 'bg-[#FB0102] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Building2 className="h-4 w-4 shrink-0" />
                <span>Corporate</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('individual');
                  setSubmitted(false);
                }}
                className={`inline-flex items-center justify-center gap-2 rounded-sm px-3 py-2.5 text-[11px] font-bold tracking-wider uppercase transition sm:px-5 sm:text-xs ${
                  mode === 'individual'
                    ? 'bg-[#FB0102] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <User className="h-4 w-4 shrink-0" />
                <span>Individual</span>
              </button>
            </div>

            <a
              href="mailto:1807frc@gmail.com?subject=FRC%201807%20Corporate%20Sponsor%20Packet%20Request"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-white/35 bg-black/50 px-5 py-3 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-xs transition hover:border-white hover:bg-black/75 sm:w-auto"
            >
              <Mail className="h-4 w-4 text-[#FB0102]" />
              Request Sponsor Packet
            </a>
          </div>
        }
      />

      {/* Sponsorship Levels / Donation Calculator + Payment Instructions */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {mode === 'corporate' ? (
            <div className="grid gap-6 lg:grid-cols-3">
              {corporateTiers.map((tier) => {
                const isSelected = selectedTier === tier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={() => setSelectedTier(tier.id)}
                    className={`flex cursor-pointer flex-col justify-between border bg-white p-8 transition ${
                      isSelected
                        ? 'border-[#FB0102] shadow-md'
                        : 'border-zinc-200 hover:border-black'
                    }`}
                  >
                    <div>
                      <div className="font-mono text-xs font-semibold tracking-widest text-[#B54B4B] uppercase">
                        {tier.name}
                      </div>
                      <div className="mt-2 font-display text-3xl text-black">{tier.range}</div>
                      <p className="mt-3 text-xs leading-relaxed text-zinc-600">{tier.tagline}</p>

                      <ul className="mt-6 space-y-3 border-t border-zinc-200 pt-6 text-sm text-zinc-700">
                        {tier.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FB0102]" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <div
                        className={`w-full rounded-sm py-2.5 text-center text-xs font-bold tracking-wider uppercase transition ${
                          isSelected
                            ? 'bg-[#FB0102] text-white'
                            : 'border border-zinc-300 text-zinc-700'
                        }`}
                      >
                        {isSelected ? 'Selected Tier' : `Select ${tier.name}`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mx-auto max-w-3xl border border-zinc-200 bg-white p-8 sm:p-10">
              <h2 className="font-display text-2xl text-black sm:text-3xl">
                CHOOSE YOUR CONTRIBUTION
              </h2>

              <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5">
                {presetDonations.map((p) => (
                  <button
                    key={p.amount}
                    type="button"
                    onClick={() => setDonationAmount(p.amount)}
                    className={`rounded-sm border py-3 font-display text-lg transition ${
                      donationAmount === p.amount
                        ? 'border-[#FB0102] bg-[#FB0102] text-white'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-black'
                    }`}
                  >
                    ${p.amount}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <label className="block font-mono text-xs text-zinc-500 uppercase">
                  Or enter a custom amount (USD)
                </label>
                <input
                  type="number"
                  min={5}
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(Math.max(5, Number(e.target.value) || 5))}
                  className="mt-2 w-full rounded-sm border border-zinc-300 bg-white px-4 py-3 font-display text-2xl text-black focus:border-[#FB0102] focus:outline-none"
                />
              </div>

              <div className="mt-6 border-l-4 border-[#FB0102] bg-zinc-50 p-4">
                <div className="font-mono text-[11px] font-semibold tracking-wider text-[#FB0102] uppercase">
                  What ${donationAmount.toLocaleString()} Helps Fund
                </div>
                <p className="mt-1 text-sm font-medium text-black">{activeImpact.impact}</p>
              </div>
            </div>
          )}

          {/* Direct Ways to Give (Exact Details from 2026–2027 Corporate Sponsor Packet) */}
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
            <div className="border border-zinc-200 bg-white p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#FB0102] uppercase">
                <Landmark className="h-4 w-4" />
                Donate by Check
              </div>
              <p className="mt-2 text-sm text-zinc-700">
                Make checks payable to <strong>&ldquo;UFRSD Booster - Robotics&rdquo;</strong> and
                mail to:
              </p>
              <address className="mt-3 border-l-2 border-zinc-300 pl-3 font-mono text-xs not-italic text-zinc-800">
                UFRSD Booster Club - Redbird Robotics
                <br />
                PO Box 295
                <br />
                Allentown, NJ 08501
              </address>
            </div>

            <div className="border border-zinc-200 bg-white p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#FB0102] uppercase">
                <Smartphone className="h-4 w-4" />
                Donate via Venmo
              </div>
              <p className="mt-2 text-sm text-zinc-700">
                Send directly to <strong className="font-mono">@ufrsdboosterclub</strong>
              </p>
              <p className="mt-2 text-xs text-zinc-600">
                Please include <strong>&ldquo;Robotics&rdquo;</strong> in the memo line.
                Verification last 4 digits: <strong className="font-mono">6616</strong>.
              </p>
              <p className="mt-3 text-xs text-zinc-500">
                All donations are tax-deductible through the Upper Freehold Regional School
                District Booster Club, a 501(c)(3) organization.
              </p>
            </div>
          </div>

          {/* Pledge / Inquiry Form */}
          <div className="mx-auto mt-10 max-w-5xl border border-zinc-200 bg-white p-8 sm:p-10">
            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h3 className="mt-4 font-display text-2xl text-black">
                  THANK YOU FOR SUPPORTING FRC 1807!
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-600">
                  We have received your sponsorship inquiry for{' '}
                  <strong className="text-black">{orgName || 'your organization'}</strong>. Our
                  Business &amp; Outreach team will follow up at{' '}
                  <strong className="text-black">{contactEmail || 'your email'}</strong> with
                  501(c)(3) UFRSD Booster Club confirmation details.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-sm border border-zinc-300 px-5 py-2.5 text-xs font-bold tracking-wider text-black uppercase hover:border-black"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl text-black">
                    {mode === 'corporate'
                      ? `BECOME A ${selectedTier.toUpperCase()} SPONSOR`
                      : `CONFIRM $${donationAmount.toLocaleString()} CONTRIBUTION`}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    501(c)(3) Tax-Deductible
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600">
                      {mode === 'corporate' ? 'Company / Organization Name' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder={mode === 'corporate' ? 'Acme Engineering Inc.' : 'Jane Doe'}
                      className="mt-1.5 w-full rounded-sm border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder-zinc-400 focus:border-[#FB0102] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600">Email Address</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="contact@company.com"
                      className="mt-1.5 w-full rounded-sm border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder-zinc-400 focus:border-[#FB0102] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-600">
                    Notes, Matching Gifts, or In-Kind Donation Details (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Interested in robot logo placement, CNC material donations, or hosting a STEM Day demo..."
                    className="mt-1.5 w-full rounded-sm border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder-zinc-400 focus:border-[#FB0102] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <a
                    href="mailto:1807frc@gmail.com"
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-600 hover:text-black"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#FB0102]" />
                    Direct contact: 1807frc@gmail.com
                  </a>
                  <button
                    type="submit"
                    className="w-full rounded-sm bg-[#FB0102] px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#d80102] sm:w-auto"
                  >
                    {mode === 'corporate' ? 'Send Sponsorship Inquiry' : 'Submit Pledge'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* YEAR-BY-YEAR SPONSORS RECOGNITION (DARK HIGH-CONTRAST LOGO GALLERY) */}
      <section id="sponsors" className="bg-black py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl text-white sm:text-4xl">
                OUR SPONSORS YEAR BY YEAR
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Thank you to the corporations, foundations, and local businesses whose support makes
                Redbird Robotics possible season after season.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-2">
              {sponsorSeasons.map((season) => (
                <button
                  key={season.year}
                  type="button"
                  onClick={() => setSelectedSponsorYear(season.year)}
                  className={`rounded-sm border px-4 py-2 font-mono text-xs font-semibold transition ${
                    selectedSponsorYear === season.year
                      ? 'border-[#FB0102] bg-[#FB0102] text-white'
                      : 'border-white/15 bg-zinc-950 text-zinc-300 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {season.label}
                </button>
              ))}
            </div>
          </div>

          {activeSponsorSeason && (
            <div className="mt-12 space-y-10">
              {(['Gold', 'Silver', 'Bronze', 'Local'] as const).map((tier) => {
                const items = activeSponsorSeason.sponsors.filter((s) => s.tier === tier);
                if (items.length === 0) return null;
                const tierTitle = tier === 'Local' ? 'Local & Community Sponsors' : `${tier} Sponsors`;
                return (
                  <div key={tier}>
                    <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          tier === 'Gold'
                            ? 'bg-amber-400'
                            : tier === 'Silver'
                              ? 'bg-zinc-300'
                              : tier === 'Bronze'
                                ? 'bg-[#B54B4B]'
                                : 'bg-zinc-500'
                        }`}
                      />
                      <h3 className="font-display text-lg tracking-wider text-white uppercase">
                        {tierTitle} · {activeSponsorSeason.label}
                      </h3>
                    </div>

                    <div
                      className={`mt-5 grid grid-cols-2 gap-3 sm:gap-4 ${
                        tier === 'Gold'
                          ? 'lg:grid-cols-3'
                          : 'lg:grid-cols-4'
                      }`}
                    >
                      {items.map((sp) => (
                        <div
                          key={sp.name}
                          className="flex flex-col items-center justify-between border border-white/10 bg-zinc-950 p-4 text-center transition hover:border-white/30 sm:p-6"
                        >
                          <div className="flex h-14 w-full items-center justify-center sm:h-20">
                            {sp.logo ? (
                              <img
                                src={sp.logo}
                                alt={sp.name}
                                className="max-h-12 max-w-full object-contain sm:max-h-16"
                              />
                            ) : (
                              <span className="font-display text-xs text-white sm:text-base">
                                {sp.name}
                              </span>
                            )}
                          </div>
                          <div className="mt-3 w-full border-t border-white/10 pt-2.5 text-[11px] font-medium text-zinc-300 sm:mt-4 sm:pt-3 sm:text-xs">
                            {sp.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
