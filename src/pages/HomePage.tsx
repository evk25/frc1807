import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Heart,
  ChevronRight,
  Trophy,
  Sparkles,
  Users,
  Compass,
  Lightbulb,
  Globe,
  Smile,
} from 'lucide-react';
import { loadInitialRobots, loadInitialSponsors, type SponsorEntry } from '../lib/markdown';
import {
  FirstPlaqueIcon,
  MiniBlueBannerIcon,
  type AwardPlaqueVariant,
} from '../components/FirstPlaqueIcon';
import PageHero from '../components/PageHero';
import { assetUrl } from '../lib/assets';

const robots = loadInitialRobots();
const featuredRobot = robots[0];

const sponsorSeasons = loadInitialSponsors();
const currentSponsorSeason = sponsorSeasons[0];

interface AwardSummaryItem {
  id: string;
  title: string;
  years: string;
  type: 'banner' | AwardPlaqueVariant;
}

const awardHighlights: AwardSummaryItem[] = [
  {
    id: 'event-winner',
    title: '5× Event Winner',
    years: '2025, 2023, 2019, 2017, 2009',
    type: 'banner',
  },
  {
    id: 'engineering',
    title: '7× Excellence in Engineering',
    years: '2025, 2024, 2023, 2022, 2020, 2019 (2×)',
    type: 'engineering',
  },
  {
    id: 'inspiration',
    title: '1× Engineering Inspiration',
    years: '2023',
    type: 'inspiration',
  },
  {
    id: 'deans',
    title: "1× FIRST Dean's List Finalist",
    years: '2018',
    type: 'deans',
  },
  {
    id: 'industrial',
    title: '4× Industrial Design',
    years: '2026, 2021, 2019 (2×)',
    type: 'industrial',
  },
  {
    id: 'creativity',
    title: '4× Creativity Award',
    years: '2026, 2025, 2023 (2×)',
    type: 'creativity',
  },
  {
    id: 'entrepreneurship',
    title: '2× Entrepreneurship',
    years: '2022, 2018',
    type: 'entrepreneurship',
  },
  {
    id: 'judges',
    title: "1× Judges' Award (Worlds)",
    years: '2025',
    type: 'judges',
  },
];

const coreValues = [
  { name: 'Discover', icon: Compass, desc: 'Explore new skills and ideas.' },
  { name: 'Innovation', icon: Lightbulb, desc: 'Use creativity and persistence to solve problems.' },
  { name: 'Impact', icon: Globe, desc: 'Apply what we learn to improve our world.' },
  { name: 'Inclusion', icon: Users, desc: 'Respect each other and embrace our differences.' },
  { name: 'Teamwork', icon: Sparkles, desc: 'We are stronger when we work together.' },
  { name: 'Fun', icon: Smile, desc: 'Enjoy and celebrate what we do!' },
];

function SponsorTierCarousel({
  title,
  accentClass,
  sponsors,
}: {
  title: string;
  accentClass: string;
  sponsors: SponsorEntry[];
}) {
  if (sponsors.length === 0) return null;
  const shouldScroll = sponsors.length >= 4;
  const track = shouldScroll ? [...sponsors, ...sponsors, ...sponsors, ...sponsors] : sponsors;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5">
        <span className={`h-2 w-2 rounded-full ${accentClass}`} />
        <h3 className="font-display text-sm tracking-widest text-white uppercase">{title}</h3>
      </div>

      {shouldScroll ? (
        <div className="relative overflow-hidden border border-white/10 bg-black py-3.5 sm:py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="animate-sponsor-marquee flex items-center gap-3 px-2 sm:gap-4">
            {track.map((sp, idx) => (
              <div
                key={`${sp.name}-${idx}`}
                className="flex h-16 w-40 shrink-0 items-center justify-center border border-white/10 bg-zinc-950 px-3 text-center sm:h-20 sm:w-52 sm:px-4"
              >
                {sp.logo ? (
                  <img
                    src={sp.logo}
                    alt={sp.name}
                    className="max-h-10 max-w-full object-contain opacity-95 sm:max-h-12"
                  />
                ) : (
                  <span className="font-display text-[11px] tracking-wide text-zinc-200 sm:text-xs">
                    {sp.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="border border-white/10 bg-black p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {sponsors.map((sp) => (
              <div
                key={sp.name}
                className="flex h-16 min-w-44 flex-1 items-center justify-center border border-white/10 bg-zinc-950 px-4 text-center sm:h-20 sm:max-w-xs"
              >
                {sp.logo ? (
                  <img
                    src={sp.logo}
                    alt={sp.name}
                    className="max-h-10 max-w-full object-contain opacity-95 sm:max-h-12"
                  />
                ) : (
                  <span className="font-display text-xs tracking-wide text-zinc-200 sm:text-sm">
                    {sp.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const goldSponsors = currentSponsorSeason?.sponsors.filter((s) => s.tier === 'Gold') ?? [];
  const silverSponsors = currentSponsorSeason?.sponsors.filter((s) => s.tier === 'Silver') ?? [];
  const bronzeSponsors = currentSponsorSeason?.sponsors.filter((s) => s.tier === 'Bronze') ?? [];
  const localSponsors = currentSponsorSeason?.sponsors.filter((s) => s.tier === 'Local') ?? [];
  const featuredDisplayName =
    featuredRobot.data.name || `${featuredRobot.data.year} ${featuredRobot.data.game}`;

  return (
    <div className="bg-white text-zinc-900">
      {/* 1. FULL-BLEED TEAM PHOTO HERO */}
      <PageHero
        tall
        image="/images/team1807/wp_01.png"
        imageAlt="Redbird Robotics Team 1807 Students and Mentors with Competition Awards"
        imagePosition="object-[center_35%]"
        title={
          <>
            SIMPLE. ROBUST. <span className="text-[#FB0102]">RELIABLE.</span>
          </>
        }
        subtitle={
          <>
            <strong className="text-white">Redbird Robotics Team 1807</strong> is a student-led
            FIRST Robotics Competition team at Allentown High School in Allentown, New Jersey.
          </>
        }
        actions={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              to="/about"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#FB0102] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#d80102] sm:w-auto"
            >
              About Team 1807
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/donate"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-white/35 bg-black/45 px-6 py-3 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-xs transition hover:border-white hover:bg-black/70 sm:w-auto"
            >
              <Heart className="h-4 w-4 text-[#FB0102]" />
              Sponsor Us
            </Link>
          </div>
        }
      />

      {/* 2. MEET <ROBOT NAME> (MOVED UP) */}
      <section className="border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-display text-3xl text-black sm:text-4xl">
            MEET {featuredDisplayName.toUpperCase()}
          </h2>

          <div className="overflow-hidden border border-zinc-200 bg-zinc-50 lg:grid lg:grid-cols-12">
            <div className="bg-black lg:col-span-6">
              <img
                src={featuredRobot.data.image || assetUrl('/images/robots/robot-2026.jpeg')}
                alt={`FRC 1807 ${featuredRobot.data.year} ${featuredDisplayName}`}
                className="aspect-[16/10] w-full object-cover object-center lg:aspect-auto lg:h-full lg:min-h-[340px]"
              />
            </div>

            <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <div className="font-mono text-xs font-semibold tracking-widest text-[#B54B4B] uppercase">
                  {featuredRobot.data.year} · {featuredRobot.data.game}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {featuredRobot.data.tagline}
                </p>

                <div className="mt-6 grid grid-cols-3 divide-x divide-zinc-200 border border-zinc-200 bg-zinc-50 py-3 text-center sm:py-3.5">
                  <div className="px-1.5">
                    <div className="font-display text-sm text-black sm:text-lg">
                      {featuredRobot.data.record}
                    </div>
                    <div className="font-mono text-[10px] text-zinc-500 uppercase">Record</div>
                  </div>
                  <div className="px-1.5">
                    <div className="font-display text-sm text-black sm:text-lg">
                      {featuredRobot.data.districtRank}
                    </div>
                    <div className="font-mono text-[10px] text-zinc-500 uppercase">FMA Rank</div>
                  </div>
                  <div className="px-1.5">
                    <div className="font-display text-sm text-[#FB0102] sm:text-lg">
                      {featuredRobot.data.awards.length}
                    </div>
                    <div className="font-mono text-[10px] text-zinc-500 uppercase">Awards</div>
                  </div>
                </div>

                <ul className="mt-6 space-y-2 text-xs text-zinc-700">
                  {featuredRobot.data.awards.map((aw) => (
                    <li key={aw} className="flex items-start gap-2">
                      <Trophy className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FB0102]" />
                      <span>{aw}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-zinc-200 pt-6">
                <Link
                  to={`/robots/${featuredRobot.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-black uppercase hover:text-[#FB0102]"
                >
                  Inspect {featuredDisplayName}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/robots"
              className="inline-flex items-center gap-2 rounded-sm bg-black px-7 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#FB0102]"
            >
              View More Robots
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. THANKS TO OUR SPONSORS (MOVED UP) */}
      <section className="border-b border-white/10 bg-zinc-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl text-white">THANKS TO OUR SPONSORS</h2>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 self-start rounded-sm bg-[#FB0102] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#d80102] sm:self-auto"
            >
              <Heart className="h-3.5 w-3.5 fill-white/20" />
              Become a Sponsor / Donate
            </Link>
          </div>

          <div className="mt-8 space-y-6">
            <SponsorTierCarousel
              title="Gold Sponsors"
              accentClass="bg-amber-400"
              sponsors={goldSponsors}
            />
            <SponsorTierCarousel
              title="Silver Sponsors"
              accentClass="bg-zinc-300"
              sponsors={silverSponsors}
            />
            <SponsorTierCarousel
              title="Bronze Sponsors"
              accentClass="bg-[#B54B4B]"
              sponsors={bronzeSponsors}
            />
            <SponsorTierCarousel
              title="Local & Community Sponsors"
              accentClass="bg-zinc-500"
              sponsors={localSponsors}
            />
          </div>
        </div>
      </section>

      {/* 4. UNIFIED NARRATIVE: OUR MISSION, STUDENT PREPARATION, FIRST & AWARDS */}
      <section className="border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Part A: Mission, Student Preparation & FIRST Core Values */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl text-black sm:text-4xl">
                OUR MISSION &amp; FIRST
              </h2>
              <blockquote className="mt-5 border-l-4 border-[#FB0102] bg-zinc-50 p-5 text-sm leading-relaxed text-zinc-800">
                &ldquo;Our mission is to inspire students with a passion for exploring STEAM and
                other aspects of <em>FIRST</em> by encouraging them to be innovative thinkers. We
                aspire to instill confidence, leadership, and communication skills in our members,
                essential for success in <em>FIRST</em> and in their future careers. We accomplish
                this all while following our motto: <strong>Simple. Robust. Reliable.</strong>&rdquo;
              </blockquote>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                Guided by <strong>FIRST®</strong>, <strong>Gracious Professionalism®</strong>, and{' '}
                <strong>Coopertition®</strong>, our goal is to prepare Allentown High School
                students for college and careers—pairing hands-on engineering, machining, and
                software rigor with the leadership, communication, and teamwork skills they will
                carry long after graduation.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {coreValues.map((cv) => {
                  const Icon = cv.icon;
                  return (
                    <div
                      key={cv.name}
                      className="border border-zinc-200 bg-zinc-50 p-5 transition hover:border-black"
                    >
                      <Icon className="h-5 w-5 text-[#FB0102]" />
                      <h3 className="mt-3 font-display text-base text-black">{cv.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">{cv.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Part B: Narrative Bridge -> Awards & FMA Positioning */}
          <div className="mt-14 border-t border-zinc-200 pt-12">
            <div className="max-w-3xl">
              <h3 className="font-display text-2xl text-black sm:text-3xl">
                RESULTS OF STUDENT-DRIVEN ENGINEERING
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
                When students take full ownership of design, fabrication, and strategy, the results
                speak for themselves. Over the past decade, that commitment has earned Redbird
                Robotics consistent top-tier positioning across the{' '}
                <strong className="text-black">FIRST Mid-Atlantic District</strong>, multiple
                World Championship appearances, and recognition from judges and peers alike:
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {awardHighlights.map((award) => (
                <div
                  key={award.id}
                  className="flex items-center gap-4 border border-zinc-200 bg-zinc-50 p-4 transition hover:border-black sm:p-5"
                >
                  <div className="shrink-0">
                    {award.type === 'banner' ? (
                      <MiniBlueBannerIcon className="h-14 w-11 drop-shadow-xs" />
                    ) : (
                      <FirstPlaqueIcon variant={award.type} className="h-14 w-12 drop-shadow-xs" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-sm leading-snug text-black sm:text-base">
                      {award.title}
                    </h4>
                    <p className="mt-1 font-mono text-[11px] leading-relaxed text-zinc-500">
                      {award.years}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-zinc-500">
                Recent FIRST Mid-Atlantic finishes include Top 16 district rankings (2022–2025), a
                2026 FMA District Championship Finals run, and 5 consecutive World Championship
                qualifications (2022–2026).
              </p>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-sm bg-black px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#FB0102]"
                >
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. IN THE SHOP & ON THE FIELD GALLERY */}
      <section className="bg-zinc-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl text-black">
              IN THE SHOP &amp; ON THE FIELD
            </h2>
            <a
              href="https://www.flickr.com/photos/202827720@N06/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-700 hover:text-[#FB0102]"
            >
              View Full Flickr Gallery
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { src: '/images/media/media_00.jpg', caption: 'Pit Crew & Mechanical Prep' },
              { src: '/images/media/media_04.jpg', caption: 'Mentor & Student Debugging' },
              { src: '/images/team1807/wp_08.jpg', caption: 'FMA District Winners' },
              { src: '/images/houston2023/houston-team-robot.jpg', caption: 'FIRST World Championship in Houston' },
              { src: '/images/houston2023/houston-field-setup.jpg', caption: 'Hopper Division Field Prep' },
              { src: '/images/media/media_06.jpg', caption: 'Team 1807 in the Stands' },
              { src: '/images/media/media_09.jpg', caption: 'Community Robot Demos' },
              { src: '/images/media/media_07.jpg', caption: 'Drive Team Behind the Glass' },
            ].map((photo) => (
              <figure
                key={photo.src}
                className="group overflow-hidden border border-zinc-200 bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={assetUrl(photo.src)}
                    alt={photo.caption}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-xs font-medium text-zinc-700">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
