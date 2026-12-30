import { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { loadInitialSponsors } from '../lib/markdown';
import PageHero from '../components/PageHero';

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
    <div className="bg-white text-[#1f1f1f]">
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
            <strong className="font-semibold text-white">45 Allentown High School students</strong>
            —funding our robot, competition fees, shop equipment, and community STEM outreach.
          </>
        }
        actions={
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="grid w-full max-w-sm grid-cols-2 border border-white/30 bg-black/70 p-1 sm:inline-flex sm:w-auto sm:max-w-none">
              <button
                type="button"
                onClick={() => {
                  setMode('corporate');
                  setSubmitted(false);
                }}
                className={`px-4 py-2 text-xs font-bold tracking-[0.1em] uppercase transition ${
                  mode === 'corporate'
                    ? 'bg-[#FB0102] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                Corporate
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('individual');
                  setSubmitted(false);
                }}
                className={`px-4 py-2 text-xs font-bold tracking-[0.1em] uppercase transition ${
                  mode === 'individual'
                    ? 'bg-[#FB0102] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                Individual
              </button>
            </div>

            <a
              href="mailto:1807frc@gmail.com?subject=FRC%201807%20Corporate%20Sponsor%20Packet%20Request"
              className="btn-outline-light w-full sm:w-auto"
            >
              Request Sponsor Packet
            </a>

            <a
              href="mailto:kohler.edward@ufrsd.net?subject=FRC%201807%20Donation%20Receipt%20Request"
              className="btn-outline-light w-full sm:w-auto"
            >
              Request Donation Receipt
            </a>
          </div>
        }
      />

      {/* Sponsorship Levels / Donation Calculator + Payment Instructions */}
      <section className="border-b border-[#e4e4e4] bg-[#f7f7f7] py-16 sm:py-20">
        <div className="container-editorial">
          {mode === 'corporate' ? (
            <div className="grid gap-6 lg:grid-cols-3">
              {corporateTiers.map((tier) => {
                const isSelected = selectedTier === tier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={() => setSelectedTier(tier.id)}
                    className={`flex cursor-pointer flex-col justify-between border border-t-4 bg-white p-7 transition sm:p-8 ${
                      isSelected
                        ? 'border-[#1f1f1f] border-t-[#FB0102]'
                        : 'border-[#e4e4e4] border-t-[#1f1f1f] hover:border-[#1f1f1f]'
                    }`}
                  >
                    <div>
                      <span className="eyebrow">{tier.name}</span>
                      <div className="mt-2 text-3xl font-bold text-[#1f1f1f]">{tier.range}</div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                        {tier.tagline}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-[#e4e4e4] pt-6 text-sm text-[#3a3a3a]">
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
                        className={`w-full border py-2.5 text-center text-xs font-bold tracking-[0.1em] uppercase transition ${
                          isSelected
                            ? 'border-[#FB0102] bg-[#FB0102] text-white'
                            : 'border-[#1f1f1f] text-[#1f1f1f]'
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
            <div className="mx-auto max-w-3xl border border-[#e4e4e4] bg-white p-8 sm:p-10">
              <span className="eyebrow">Individual Support</span>
              <h2 className="section-heading mt-1.5">Choose Your Contribution</h2>

              <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5">
                {presetDonations.map((p) => (
                  <button
                    key={p.amount}
                    type="button"
                    onClick={() => setDonationAmount(p.amount)}
                    className={`border py-3 text-lg font-bold transition ${
                      donationAmount === p.amount
                        ? 'border-[#FB0102] bg-[#FB0102] text-white'
                        : 'border-[#e4e4e4] bg-[#f7f7f7] text-[#1f1f1f] hover:border-[#1f1f1f]'
                    }`}
                  >
                    ${p.amount}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <label className="block text-xs font-bold tracking-wider text-[#525252] uppercase">
                  Or enter a custom amount (USD)
                </label>
                <input
                  type="number"
                  min={5}
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(Math.max(5, Number(e.target.value) || 5))}
                  className="mt-2 w-full border border-[#cccccc] bg-white px-4 py-3 text-2xl font-bold text-[#1f1f1f] focus:border-[#FB0102] focus:outline-none"
                />
              </div>

              <div className="mt-6 border-l-4 border-[#FB0102] bg-[#f7f7f7] p-4">
                <div className="text-xs font-bold tracking-wider text-[#FB0102] uppercase">
                  What ${donationAmount.toLocaleString()} Helps Fund
                </div>
                <p className="mt-1 text-sm font-medium text-[#1f1f1f]">{activeImpact.impact}</p>
              </div>
            </div>
          )}

          {/* Direct Ways to Give */}
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
            <div className="border border-[#e4e4e4] border-l-4 border-l-[#1f1f1f] bg-white p-6">
              <div className="text-xs font-bold tracking-[0.12em] text-[#FB0102] uppercase">
                Donate by Check
              </div>
              <p className="mt-2 text-sm text-[#3a3a3a]">
                Make checks payable to <strong>&ldquo;UFRSD Booster - Robotics&rdquo;</strong> and
                mail to:
              </p>
              <address className="mt-3 border-l-2 border-[#e4e4e4] pl-3 text-xs not-italic leading-relaxed text-[#1f1f1f]">
                UFRSD Booster Club - Redbird Robotics
                <br />
                PO Box 295
                <br />
                Allentown, NJ 08501
              </address>
            </div>

            <div className="border border-[#e4e4e4] border-l-4 border-l-[#1f1f1f] bg-white p-6">
              <div className="text-xs font-bold tracking-[0.12em] text-[#FB0102] uppercase">
                Donate via Venmo
              </div>
              <p className="mt-2 text-sm text-[#3a3a3a]">
                Send directly to <strong>@ufrsdboosterclub</strong>
              </p>
              <p className="mt-2 text-xs text-[#525252]">
                Please include <strong>&ldquo;Robotics&rdquo;</strong> in the memo line.
                Verification last 4 digits: <strong>6616</strong>.
              </p>
              <p className="mt-3 text-xs text-[#525252]">
                All donations are tax-deductible through the Upper Freehold Regional School
                District Booster Club, a 501(c)(3) organization.
              </p>
            </div>
          </div>

          {/* Pledge / Inquiry Form */}
          <div className="mx-auto mt-10 max-w-5xl border border-[#e4e4e4] bg-white p-8 sm:p-10">
            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
                <h3 className="mt-4 text-2xl font-bold text-[#1f1f1f]">
                  Thank You for Supporting FRC 1807
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm text-[#525252]">
                  We have received your sponsorship inquiry for{' '}
                  <strong className="text-[#1f1f1f]">{orgName || 'your organization'}</strong>. Our
                  Business &amp; Outreach team will follow up at{' '}
                  <strong className="text-[#1f1f1f]">{contactEmail || 'your email'}</strong> with
                  501(c)(3) UFRSD Booster Club confirmation details.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-outline mt-6"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e4e4] pb-4">
                  <h3 className="text-xl font-bold text-[#1f1f1f]">
                    {mode === 'corporate'
                      ? `Become a ${selectedTier.charAt(0).toUpperCase() + selectedTier.slice(1)} Sponsor`
                      : `Confirm $${donationAmount.toLocaleString()} Contribution`}
                  </h3>
                  <span className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
                    501(c)(3) Tax-Deductible
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#525252]">
                      {mode === 'corporate' ? 'Company / Organization Name' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder={mode === 'corporate' ? 'Acme Engineering Inc.' : 'Jane Doe'}
                      className="mt-1.5 w-full border border-[#cccccc] bg-white px-3.5 py-2.5 text-sm text-[#1f1f1f] placeholder-zinc-400 focus:border-[#FB0102] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#525252]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="contact@company.com"
                      className="mt-1.5 w-full border border-[#cccccc] bg-white px-3.5 py-2.5 text-sm text-[#1f1f1f] placeholder-zinc-400 focus:border-[#FB0102] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#525252]">
                    Notes, Matching Gifts, or In-Kind Donation Details (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Interested in robot logo placement, CNC material donations, or hosting a STEM Day demo..."
                    className="mt-1.5 w-full border border-[#cccccc] bg-white px-3.5 py-2.5 text-sm text-[#1f1f1f] placeholder-zinc-400 focus:border-[#FB0102] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <a
                    href="mailto:1807frc@gmail.com"
                    className="text-xs font-medium text-[#525252] hover:text-[#1f1f1f] hover:underline"
                  >
                    Direct contact: 1807frc@gmail.com
                  </a>
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    {mode === 'corporate' ? 'Send Sponsorship Inquiry' : 'Submit Pledge'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* YEAR-BY-YEAR SPONSORS RECOGNITION */}
      <section id="sponsors" className="bg-[#111111] py-16 text-white sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow text-zinc-400">Partner Archive</span>
              <h2 className="section-heading-light mt-1.5">Our Sponsors Year by Year</h2>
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
                  className={`border px-3.5 py-2 text-xs font-semibold transition ${
                    selectedSponsorYear === season.year
                      ? 'border-[#FB0102] bg-[#FB0102] text-white'
                      : 'border-white/15 bg-[#181818] text-zinc-300 hover:border-white/40 hover:text-white'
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
                const tierTitle =
                  tier === 'Local' ? 'Local & Community Sponsors' : `${tier} Sponsors`;
                return (
                  <div key={tier}>
                    <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                      <span
                        className={`h-3.5 w-1 ${
                          tier === 'Gold'
                            ? 'bg-amber-400'
                            : tier === 'Silver'
                              ? 'bg-zinc-300'
                              : tier === 'Bronze'
                                ? 'bg-[#B54B4B]'
                                : 'bg-zinc-500'
                        }`}
                      />
                      <h3 className="text-sm font-bold tracking-[0.14em] text-white uppercase">
                        {tierTitle} · {activeSponsorSeason.label}
                      </h3>
                    </div>

                    <div
                      className={`mt-5 grid grid-cols-2 gap-3 sm:gap-4 ${
                        tier === 'Gold' ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                      }`}
                    >
                      {items.map((sp) => (
                        <div
                          key={sp.name}
                          className="flex flex-col items-center justify-between border border-white/10 bg-[#181818] p-4 text-center transition hover:border-white/30 sm:p-6"
                        >
                          <div className="flex h-14 w-full items-center justify-center sm:h-20">
                            {sp.logo ? (
                              <img
                                src={sp.logo}
                                alt={sp.name}
                                className="max-h-12 max-w-full object-contain sm:max-h-16"
                              />
                            ) : (
                              <span className="text-xs font-bold text-white sm:text-base">
                                {sp.name}
                              </span>
                            )}
                          </div>
                          <div className="mt-3 w-full border-t border-white/10 pt-2.5 text-xs font-medium text-zinc-300 sm:mt-4 sm:pt-3">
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
