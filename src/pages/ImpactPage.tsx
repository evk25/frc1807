import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { assetUrl } from '../lib/assets';
import {
  Users,
  School,
  Trophy,
  GraduationCap,
  Briefcase,
  Wrench,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';

const threeCommunityPillars = [
  {
    eyebrow: 'Community Demonstrations',
    title: 'Putting Robots in Kids’ Hands',
    icon: Users,
    image: '/images/media/media_01.jpg',
    imageAlt: 'Elementary students gathered around the FRC 1807 robot at Science Night Live',
    stat: 'Allentown Fall Festival · Millstone Day · Science Night Live',
    desc: 'Every year our students bring our competition robots directly into town—at the Allentown Fall Festival, Millstone Day, and Science Night Live at Newell Elementary School—letting kids drive the robot, ask questions, and experience STEM up close.',
  },
  {
    eyebrow: 'Youth STEM Pipeline',
    title: 'Mentoring the Next Generation Early',
    icon: School,
    image: '/images/flickr/photo_00.jpg',
    imageAlt: 'Youth STEM workshop visit inside the Allentown High School robotics lab',
    stat: 'Stone Bridge Middle School · FLL · Girl Scouts',
    desc: 'High school members run the Stone Bridge Middle School STEM Club (teaching Onshape CAD, 3D printing, and coding), mentor FIRST Lego League teams, host shop tours for local scouts, and help Girl Scout troops earn their Programming Badges.',
  },
  {
    eyebrow: 'FIRST & Civic Leadership',
    title: 'Hosting FMA & Building for the Nation',
    icon: Trophy,
    image: '/images/team1807/wp_08.jpg',
    imageAlt: 'Redbird Robotics students celebrating with their robot and FIRST Mid-Atlantic banners',
    stat: '2024 Allentown District Event · Obama Presidential Center',
    desc: 'We hosted 27 New Jersey teams and ~1,500 spectators/day at the 2024 Allentown District Event with zero negative reviews, shared our student-built offline scouting app at Worlds in Houston, and fabricated historic patent model replicas for the Barack Obama Presidential Center in Chicago.',
  },
];

const alumniSchools = [
  { name: 'The Wharton School, Univ. of Pennsylvania', field: 'Accounting & Finance' },
  { name: 'Worcester Polytechnic Institute (WPI)', field: 'Robotics Engineering (B.S. & M.S.)' },
  { name: 'Northeastern University', field: 'Mechanical Engineering' },
  { name: 'Cal Poly San Luis Obispo', field: 'Aerospace Engineering' },
  { name: 'Purdue University', field: 'Engineering & STEM' },
  { name: 'Rutgers University', field: 'Industrial & Systems Eng. · Pre-Med · Army ROTC' },
  { name: 'Auburn University', field: 'Mechanical Engineering' },
  { name: 'University of Tennessee – Knoxville', field: 'Nuclear Engineering' },
];

const alumniEmployers = [
  { name: 'Jane Street', role: 'IT Operations & Systems Engineering' },
  { name: 'Kubik-Maltbie', role: 'Exhibit & Industrial Design (3 Team 1807 Alumni)' },
  { name: 'U.S. Army ROTC', role: 'Leadership & Officer Development' },
  { name: 'Cal Poly Aerospace Labs', role: 'Undergraduate Research & Flight Systems' },
  { name: 'Ericsson', role: 'Telecommunications & Data Engineering' },
  { name: 'Returning 1807 Mentors', role: 'Controls, CAD, Fabrication & Business' },
];

export default function ImpactPage() {
  return (
    <div className="bg-white text-zinc-900">
      {/* 1. FULL-BLEED PHOTO HERO WITH KIDS INTERACTING WITH OUR ROBOT */}
      <PageHero
        image="/images/media/media_09.jpg"
        imageAlt="Kids in the community exploring and driving the FRC 1807 robot"
        imagePosition="object-[center_40%]"
        title="OUR IMPACT"
        subtitle={
          <>
            Redbird Robotics is about building robots—and even more, about{' '}
            <strong className="text-white">teaching STEM skills</strong> and{' '}
            <strong className="text-white">mentoring students</strong> into well-rounded leaders.
          </>
        }
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:1807frc@gmail.com"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#FB0102] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#d80102]"
            >
              Request a Robot Demo
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/donate"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/35 bg-black/45 px-6 py-3 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-xs hover:border-white hover:bg-black/70"
            >
              Support Our Mission
            </Link>
          </div>
        }
      />

      {/* 2. THREE PILLARS OF COMMUNITY IMPACT & SPREADING FIRST */}
      <section className="border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl text-black sm:text-4xl">
              THREE WAYS WE EXPAND STEM ACCESS
            </h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {threeCommunityPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="flex flex-col overflow-hidden border border-zinc-200 bg-zinc-50"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={assetUrl(pillar.image)}
                      alt={pillar.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#FB0102] uppercase">
                      <Icon className="h-3.5 w-3.5" />
                      {pillar.eyebrow}
                    </div>
                    <h3 className="mt-2 font-display text-xl text-black">{pillar.title}</h3>
                    <div className="mt-1 font-mono text-[11px] text-[#B54B4B]">{pillar.stat}</div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">{pillar.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HARD ENGINEERING + SOFT LEADERSHIP & TEAMWORK (SPRINKLED REAL PHOTOS) */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl text-black">
                HARD ENGINEERING SKILLS. SOFT LEADERSHIP SKILLS.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                Inside our Allentown High School workshop, mentors guide students to solve real
                engineering problems—while giving them the ownership to lead subteams, communicate
                with sponsors, and collaborate under pressure.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex gap-3 border border-zinc-200 bg-white p-4">
                  <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-[#FB0102]" />
                  <div>
                    <div className="text-sm font-bold text-black">Hard Engineering Skills</div>
                    <p className="mt-0.5 text-xs text-zinc-600">
                      CAD modeling, CNC machining, electrical integration, Java controls, vision,
                      and quantitative match analytics.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 border border-zinc-200 bg-white p-4">
                  <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-[#FB0102]" />
                  <div>
                    <div className="text-sm font-bold text-black">
                      Soft Leadership &amp; Teamwork
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-600">
                      Public speaking, project management, peer mentoring, Gracious
                      Professionalism®, and resilient teamwork.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {[
                { src: '/images/houston2023/houston-programming.jpg', caption: 'Field-Side Software Debugging' },
                { src: '/images/media/media_04.jpg', caption: 'Mentor & Student Code Debugging' },
                { src: '/images/houston2023/houston-alliance.jpg', caption: 'Global Alliance Collaboration at Worlds' },
                { src: '/images/houston2023/houston-school-sign.jpg', caption: 'Upper Freehold Community Support' },
              ].map((img) => (
                <figure
                  key={img.src}
                  className="overflow-hidden border border-zinc-200 bg-white"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-black">
                    <img
                      src={assetUrl(img.src)}
                      alt={img.caption}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-3 py-2 text-[11px] font-medium text-zinc-700">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BARACK OBAMA PRESIDENTIAL CENTER FEATURE */}
      <section className="border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden border border-zinc-200 bg-zinc-50 lg:grid lg:grid-cols-12">
            <div className="bg-black lg:col-span-5">
              <img
                src={assetUrl('/images/flickr/photo_02.jpg')}
                alt="Redbird Robotics Workshop & Precision Fabrication"
                className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full lg:min-h-[300px]"
              />
            </div>
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <h2 className="font-display text-2xl text-black sm:text-3xl">
                BARACK OBAMA PRESIDENTIAL CENTER
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                Balancing build season and summer breaks over more than a year, our students
                fabricated replicas of the <strong>1874 John Peer gear-cutting machine</strong> and
                the <strong>1877 Henry Williams steamship water wheel</strong> patent models for the
                Oval Office recreation at the Barack Obama Presidential Center. Delivered in Fall
                2025, the models are displayed in custom vitrines designed and built by three Team
                1807 alumni working at <strong>Kubik</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHERE OUR ALUMNI GO — UNIVERSITIES, EMPLOYERS & LINKEDIN NETWORK */}
      <section className="bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl text-white sm:text-4xl">
                WHERE OUR ALUMNI GO
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Redbird Robotics graduates carry their engineering and leadership foundation into
                top universities, technical internships, and careers across engineering, finance,
                design, and public service.
              </p>
            </div>

            <a
              href="https://www.linkedin.com/company/frc1807/home/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-sm border border-white/25 bg-zinc-950 px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:border-[#FB0102] md:self-auto"
            >
              Connect on LinkedIn (Alumni Network)
              <ArrowRight className="h-3.5 w-3.5 text-[#FB0102]" />
            </a>
          </div>

          <div className="mt-6 border-l-2 border-[#FB0102] bg-zinc-950 px-5 py-3.5 text-xs leading-relaxed text-zinc-300">
            <strong className="text-white">Professional Development for Alumni:</strong> Students
            and graduates list Redbird Robotics on{' '}
            <a
              href="https://www.linkedin.com/company/frc1807/home/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white underline decoration-[#FB0102] underline-offset-4 hover:text-[#FB0102]"
            >
              our official LinkedIn page
            </a>{' '}
            to connect with fellow alumni, industry mentors, and corporate sponsors for internships
            and career mentorship.
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Universities */}
            <div className="border border-white/10 bg-zinc-950 p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-[#FB0102] uppercase">
                <GraduationCap className="h-4 w-4" />
                Universities &amp; Programs
              </div>
              <ul className="mt-5 divide-y divide-white/10">
                {alumniSchools.map((s) => (
                  <li key={s.name} className="py-3">
                    <div className="text-sm font-bold text-white">{s.name}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-zinc-400">{s.field}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Employers & Career Paths */}
            <div className="border border-white/10 bg-zinc-950 p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-[#B54B4B] uppercase">
                <Briefcase className="h-4 w-4" />
                Employers, Internships &amp; Careers
              </div>
              <ul className="mt-5 divide-y divide-white/10">
                {alumniEmployers.map((e) => (
                  <li key={e.name} className="py-3">
                    <div className="text-sm font-bold text-white">{e.name}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-zinc-400">{e.role}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
