import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { assetUrl } from '../lib/assets';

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
    points: [
      'Parametric 3D CAD modeling (Onshape & SolidWorks) and design-for-manufacturing (DFM)',
      'Safe operation of CNC routers, mills, lathes, and precision aluminum fabrication',
      'Java WPILib software engineering, PID controls, AprilTag vision, and electrical diagnostics',
    ],
  },
  {
    title: 'Leadership & Project Execution',
    points: [
      'Managing subteam deliverables, budgets, and hard 6-week build-season deadlines',
      'Running peer design reviews, troubleshooting under competition pressure, and pit operations',
      'Mentoring younger students at Stone Bridge Middle School and onboarding new rookies',
    ],
  },
  {
    title: 'Communication & Business Acumen',
    points: [
      'Pitching corporate sponsors, writing grants, and managing team branding standards',
      'Defending engineering decisions to industry judges at district and World Championship events',
      'Collaborating transparently with alliance partners through Gracious Professionalism®',
    ],
  },
  {
    title: 'College & Career Readiness',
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
    desc: 'Students fabricated historic 1874 gear-cutting machine and 1877 steamship water wheel patent model replicas for the Oval Office recreation in Chicago—housed in museum vitrines built by three 1807 alumni at Kubik.',
  },
  {
    tag: '2024 · Community Host',
    title: 'Allentown District Event',
    desc: 'Hosted 27 New Jersey FRC teams and ~1,500 spectators per day right at Allentown High School, earning zero negative reviews from FIRST.',
  },
  {
    tag: 'Ongoing · Youth Pipeline',
    title: 'Middle School & Local STEAM',
    desc: 'Student mentors run the Stone Bridge Middle School STEM Club (Onshape, 3D printing, coding), mentor FLL teams, support Girl Scout Programming Badges, and demo robots at Millstone Day, Fall Festival, and Science Night Live.',
  },
  {
    tag: '2025 · Global Collaboration',
    title: 'Scouting at Worlds & Team 1812',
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
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        image="/images/media/media_00.jpg"
        imageAlt="Redbird Robotics students collaborating around the 1807 robot in the competition pit"
        imagePosition="object-[center_35%]"
        title="ABOUT US"
        subtitle={
          <>
            Founded in 2006 at <strong className="font-semibold text-white">Allentown High School</strong>,
            Redbird Robotics is a 45-student engineering and business organization competing in the{' '}
            <strong className="font-semibold text-white">FIRST Mid-Atlantic District</strong>.
          </>
        }
      />

      {/* 1. OUR MISSION & TEAM GOALS */}
      <section className="border-b border-[#e4e4e4] bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="eyebrow">Who We Are</span>
              <h2 className="section-heading mt-1.5">Our Goals</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#434343]">
                Our mission is to inspire students with a passion for exploring STEAM and{' '}
                <em>FIRST</em> by encouraging innovative thinking while instilling confidence,
                leadership, and communication skills—all guided by our motto:{' '}
                <strong className="text-[#1f1f1f]">Simple. Robust. Reliable.</strong>
              </p>

              <div className="mt-7 flex flex-col items-start gap-4 border border-[#e4e4e4] border-l-4 border-l-[#FB0102] bg-[#f7f7f7] p-5 sm:flex-row sm:items-center">
                <img
                  src={assetUrl('/brand/logo-light-bg.png')}
                  alt="Redbird Robotics Team 1807 Official Logo"
                  className="h-14 w-auto shrink-0 object-contain"
                />
                <div>
                  <div className="text-sm font-bold text-[#1f1f1f]">2026–2027 Team Handbook</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#525252]">
                    Overview of expectations, safety standards, travel, and subteam roles.
                  </p>
                  <a
                    href="mailto:1807frc@gmail.com?subject=FRC%201807%20Team%20Handbook%20Request"
                    className="mt-2 inline-block text-xs font-bold tracking-wider text-[#FB0102] uppercase hover:text-[#1f1f1f] hover:underline"
                  >
                    Request Team Handbook →
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {teamGoals.map((goal) => (
                <div
                  key={goal.title}
                  className="border border-[#e4e4e4] bg-[#f7f7f7] p-6"
                >
                  <h3 className="text-base font-bold text-[#1f1f1f]">{goal.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252]">{goal.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPECTED OUTCOMES FOR STUDENTS */}
      <section className="border-b border-[#e4e4e4] bg-[#f7f7f7] py-16 sm:py-20">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <span className="eyebrow">Student Development</span>
            <h2 className="section-heading mt-1.5">Expected Outcomes for Students</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#434343]">
              Whether a student joins as a freshman curious about tools or as a senior leading
              autonomous software, Redbird Robotics is structured so every member graduates with
              measurable technical, leadership, and professional skills.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {studentOutcomes.map((outcome) => (
              <div
                key={outcome.title}
                className="border border-[#e4e4e4] border-t-4 border-t-[#1f1f1f] bg-white p-6 sm:p-7"
              >
                <h3 className="text-lg font-bold text-[#1f1f1f]">{outcome.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#434343]">
                  {outcome.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FB0102]" />
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Real Student Mentoring & Teamwork Photos */}
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                src: '/images/houston2023/houston-field-setup.jpg',
                caption: 'Mentor-guided field prep at FIRST Championship',
              },
              {
                src: '/images/houston2023/houston-alliance.jpg',
                caption: 'Coopertition & alliance teamwork in Houston',
              },
              {
                src: '/images/media/media_11.jpg',
                caption: 'Student-led design & strategy briefings',
              },
            ].map((photo) => (
              <figure key={photo.src} className="border border-[#e4e4e4] bg-white">
                <div className="aspect-[16/10] overflow-hidden bg-[#111111]">
                  <img
                    src={assetUrl(photo.src)}
                    alt={photo.caption}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-medium text-[#525252]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RECENT COMMUNITY IMPACTS */}
      <section className="border-b border-[#e4e4e4] bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">Beyond the Field</span>
              <h2 className="section-heading mt-1.5">Recent Community Impact</h2>
            </div>
            <Link
              to="/impact"
              className="text-xs font-bold tracking-[0.1em] text-[#1f1f1f] uppercase underline decoration-[#FB0102] decoration-2 underline-offset-4 transition hover:text-[#FB0102]"
            >
              Explore Full Impact Page
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {recentImpacts.map((item) => (
              <div
                key={item.title}
                className="border border-[#e4e4e4] border-l-4 border-l-[#FB0102] bg-[#f7f7f7] p-6"
              >
                <div className="text-[11px] font-bold tracking-[0.12em] text-[#B54B4B] uppercase">
                  {item.tag}
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-[#1f1f1f]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525252]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TEAM STRUCTURE & MEETING SCHEDULE */}
      <section className="bg-[#f7f7f7] py-16 sm:py-20">
        <div className="container-editorial">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="border border-[#e4e4e4] bg-white p-6 sm:p-8 lg:col-span-5">
              <span className="eyebrow">Organization</span>
              <h2 className="mt-1.5 text-2xl font-bold text-[#1f1f1f]">Seven Subteams</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                Students organize like a real engineering company across seven specialized
                subteams, led by student captains and advised by faculty and industry mentors:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {subteams.map((name) => (
                  <span
                    key={name}
                    className="border border-[#e4e4e4] bg-[#f7f7f7] px-3 py-1.5 text-xs font-medium text-[#1f1f1f]"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <Link to="/membership" className="btn-outline">
                  View Leadership &amp; Mentors
                </Link>
              </div>
            </div>

            <div className="border border-[#e4e4e4] bg-white p-6 sm:p-8 lg:col-span-7">
              <span className="eyebrow">Season Calendar</span>
              <h2 className="mt-1.5 text-2xl font-bold text-[#1f1f1f]">Meeting Schedule</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                <div className="border-l-4 border-[#1f1f1f] pl-4">
                  <div className="text-base font-bold text-[#1f1f1f]">Pre-Season</div>
                  <div className="mt-0.5 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    Sep – Dec
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                    Hands-on training &amp; offseason events. <strong>Tue &amp; Thu</strong>, 2:15 –
                    4:30 PM.
                  </p>
                </div>
                <div className="border-l-4 border-[#FB0102] pl-4">
                  <div className="text-base font-bold text-[#1f1f1f]">Build &amp; Compete</div>
                  <div className="mt-0.5 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    Jan – May
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                    <strong>Tue &amp; Thu</strong> 2:30 – 9:00 PM &amp; <strong>Sat</strong> 9:00 AM
                    – 4:00 PM.
                  </p>
                </div>
                <div className="border-l-4 border-[#B54B4B] pl-4">
                  <div className="text-base font-bold text-[#1f1f1f]">Post-Season</div>
                  <div className="mt-0.5 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    Jun – Aug
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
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
