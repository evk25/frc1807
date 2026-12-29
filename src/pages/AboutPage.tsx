import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { assetUrl } from '../lib/assets';
import {
  GraduationCap,
  Wrench,
  Users,
  Briefcase,
  Landmark,
  Trophy,
  School,
  Globe,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const teamGoals = [
  {
    title: 'Student-Owned Engineering',
    desc: 'Every robot is designed in 3D CAD, machined in-house, wired, and programmed by Allentown High School students—supported by industry mentors who teach rather than take over.',
  },
  {
    title: 'Zero-Barrier STEAM Access',
    desc: 'No prior robotics, coding, or shop experience is required. Our fall pre-season trains incoming students from the ground up in safety, tools, CAD, and Java before January kickoff.',
  },
  {
    title: 'Simple. Robust. Reliable.',
    desc: 'We prioritize disciplined engineering trade-offs over fragile complexity—building serviceable competition robots capable of consistent playoff performance in FIRST Mid-Atlantic.',
  },
  {
    title: 'Lasting Community Impact',
    desc: 'We treat outreach as a core pillar of the team, expanding youth STEM pipelines across Upper Freehold and taking on real-world fabrication projects beyond the competition field.',
  },
];

const studentOutcomes = [
  {
    title: 'Hands-On Technical Proficiency',
    icon: Wrench,
    points: [
      'Parametric 3D CAD modeling (Onshape & SolidWorks) and design-for-manufacturing (DFM)',
      'Safe operation of CNC routers, mills, lathes, and precision aluminum fabrication',
      'Java WPILib software engineering, PID controls, AprilTag vision, and electrical diagnostics',
    ],
  },
  {
    title: 'Leadership & Project Execution',
    icon: Users,
    points: [
      'Managing subteam deliverables, budgets, and hard 6-week build-season deadlines',
      'Running peer design reviews, troubleshooting under competition pressure, and pit operations',
      'Mentoring younger students at Stone Bridge Middle School and onboarding new rookies',
    ],
  },
  {
    title: 'Communication & Business Acumen',
    icon: Briefcase,
    points: [
      'Pitching corporate sponsors, writing grants, and managing team branding standards',
      'Defending engineering decisions to industry judges at district and World Championship events',
      'Collaborating transparently with alliance partners through Gracious Professionalism®',
    ],
  },
  {
    title: 'College & Career Readiness',
    icon: GraduationCap,
    points: [
      'A portfolio of real competition robots, codebases, and fabrication work before graduation',
      'Direct mentorship from practicing engineers, faculty advisors, and returning 1807 alumni',
      'Strong pathways into mechanical/electrical engineering, computer science, industrial design, and business',
    ],
  },
];

const recentImpacts = [
  {
    tag: '2025 · National Project',
    title: 'Barack Obama Presidential Center',
    icon: Landmark,
    desc: 'Students fabricated historic 1874 gear-cutting machine and 1877 steamship water wheel patent model replicas for the Oval Office recreation in Chicago—housed in museum vitrines built by three 1807 alumni at Kubik.',
  },
  {
    tag: '2024 · Community Host',
    title: 'Allentown District Event',
    icon: Trophy,
    desc: 'Hosted 27 New Jersey FRC teams and ~1,500 spectators per day right at Allentown High School, earning zero negative reviews from FIRST.',
  },
  {
    tag: 'Ongoing · Youth Pipeline',
    title: 'Middle School & Local STEAM',
    icon: School,
    desc: 'Student mentors run the Stone Bridge Middle School STEM Club (Onshape, 3D printing, coding), mentor FLL teams, support Girl Scout Programming Badges, and demo robots at Millstone Day, Fall Festival, and Science Night Live.',
  },
  {
    tag: '2025 · Global Collaboration',
    title: 'Scouting at Worlds & Team 1812',
    icon: Globe,
    desc: 'Trained international FRC teams in Houston on our student-built offline digital scouting app, and previously fielded secondary Team 1812 (Blackbird Robotics) to give newer students full robot-building leadership.',
  },
];

const subteams = [
  'Design & CAD',
  'Build & Mechanical',
  'Machining & CNC',
  'Electrical',
  'Programming',
  'Strategy & Scouting',
  'Business & Outreach',
];

export default function AboutPage() {
  return (
    <div className="bg-white text-zinc-900">
      <PageHero
        image="/images/media/media_00.jpg"
        imageAlt="Redbird Robotics students collaborating around the 1807 robot in the competition pit"
        imagePosition="object-[center_35%]"
        title="ABOUT US"
        subtitle={
          <>
            Founded in 2006 at <strong className="text-white">Allentown High School</strong>,
            Redbird Robotics is a 45-student engineering and business organization competing in the{' '}
            <strong className="text-white">FIRST Mid-Atlantic District</strong>.
          </>
        }
      />

      {/* 1. OUR MISSION & TEAM GOALS */}
      <section className="border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl text-black">OUR GOALS</h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                Our mission is to inspire students with a passion for exploring STEAM and{' '}
                <em>FIRST</em> by encouraging innovative thinking while instilling confidence,
                leadership, and communication skills—all guided by our motto:{' '}
                <strong>Simple. Robust. Reliable.</strong>
              </p>

              <div className="mt-6 flex flex-col items-start gap-4 border border-zinc-200 bg-zinc-50 p-5 sm:flex-row sm:items-center">
                <img
                  src={assetUrl('/brand/logo-light-bg.png')}
                  alt="Redbird Robotics Team 1807 Official Logo"
                  className="h-16 w-auto shrink-0 object-contain"
                />
                <div>
                  <div className="font-display text-sm text-black">2026–2027 Team Handbook</div>
                  <p className="mt-0.5 text-xs text-zinc-600">
                    Full overview of expectations, safety standards, travel, and subteam roles.
                  </p>
                  <a
                    href="mailto:1807frc@gmail.com?subject=FRC%201807%20Team%20Handbook%20Request"
                    className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FB0102] hover:underline"
                  >
                    Request Team Handbook →
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {teamGoals.map((goal) => (
                <div key={goal.title} className="border border-zinc-200 bg-zinc-50 p-6">
                  <h3 className="font-display text-base text-black">{goal.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">{goal.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPECTED OUTCOMES FOR STUDENTS */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl text-black sm:text-4xl">
              EXPECTED OUTCOMES FOR STUDENTS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Whether a student joins as a freshman curious about tools or as a senior leading
              autonomous software, Redbird Robotics is structured so every member graduates with
              measurable technical, leadership, and professional skills.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {studentOutcomes.map((outcome) => {
              const Icon = outcome.icon;
              return (
                <div key={outcome.title} className="border border-zinc-200 bg-white p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#FB0102]/10 text-[#FB0102]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg text-black">{outcome.title}</h3>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-zinc-700">
                    {outcome.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB0102]" />
                        <span className="text-xs leading-relaxed sm:text-sm">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Real Student Mentoring & Teamwork Photos */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { src: '/images/houston2023/houston-field-setup.jpg', caption: 'Mentor-guided field prep at FIRST Championship' },
              { src: '/images/houston2023/houston-alliance.jpg', caption: 'Coopertition & alliance teamwork in Houston' },
              { src: '/images/media/media_11.jpg', caption: 'Student-led design & strategy briefings' },
            ].map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden border border-zinc-200 bg-white"
              >
                <div className="aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={assetUrl(photo.src)}
                    alt={photo.caption}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-xs font-medium text-zinc-600">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RECENT COMMUNITY IMPACTS */}
      <section className="border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl text-black sm:text-4xl">
              RECENT COMMUNITY IMPACT
            </h2>
            <Link
              to="/impact"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FB0102] hover:underline"
            >
              Explore Full Impact Page
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {recentImpacts.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 border border-zinc-200 bg-zinc-50 p-6 transition hover:border-black"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-black text-white">
                    <Icon className="h-5 w-5 text-[#FB0102]" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] font-semibold text-[#B54B4B] uppercase">
                      {item.tag}
                    </div>
                    <h3 className="mt-1 font-display text-lg text-black">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TEAM STRUCTURE & ANNUAL SCHEDULE */}
      <section className="bg-zinc-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-5">
              <h2 className="font-display text-2xl text-black">SEVEN SUBTEAMS</h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                Students organize like a real engineering company across seven specialized
                subteams, led by student captains and advised by faculty and industry mentors:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {subteams.map((name) => (
                  <span
                    key={name}
                    className="rounded-sm border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-black uppercase hover:text-[#FB0102]"
                >
                  View Current Leadership &amp; Mentors
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="border border-zinc-200 bg-black p-6 text-white sm:p-8 lg:col-span-7">
              <h2 className="font-display text-2xl text-white">MEETING SCHEDULE</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                <div className="border-l-2 border-white/25 pl-4">
                  <div className="font-display text-base text-white">Pre-Season</div>
                  <div className="font-mono text-[11px] text-zinc-400">Sep – Dec</div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    Hands-on training &amp; offseason events. <strong>Tue &amp; Thu</strong>, 2:15 –
                    4:30 PM.
                  </p>
                </div>
                <div className="border-l-2 border-[#FB0102] pl-4">
                  <div className="font-display text-base text-white">Build &amp; Compete</div>
                  <div className="font-mono text-[11px] text-zinc-400">Jan – May</div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    <strong>Tue &amp; Thu</strong> 2:30 – 9:00 PM &amp; <strong>Sat</strong> 9:00 AM
                    – 4:00 PM.
                  </p>
                </div>
                <div className="border-l-2 border-[#B54B4B] pl-4">
                  <div className="font-display text-base text-white">Post-Season</div>
                  <div className="font-mono text-[11px] text-zinc-400">Jun – Aug</div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    Community demos, outreach projects, shop upgrades &amp; next-year planning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
