import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { assetUrl } from '../lib/assets';

const threeCommunityPillars = [
  {
    eyebrow: 'Community Demonstrations',
    title: 'Putting Robots in Kids’ Hands',
    image: '/images/media/media_01.jpg',
    imageAlt: 'Elementary students gathered around the FRC 1807 robot at Science Night Live',
    stat: 'Allentown Fall Festival · Millstone Day · Science Night Live',
    desc: 'Every year our students bring our competition robots directly into town—at the Allentown Fall Festival, Millstone Day, and Science Night Live at Newell Elementary School—letting kids drive the robot, ask questions, and experience STEM up close.',
  },
  {
    eyebrow: 'Youth STEM Pipeline',
    title: 'Mentoring the Next Generation Early',
    image: '/images/flickr/photo_00.jpg',
    imageAlt: 'Youth STEM workshop visit inside the Allentown High School robotics lab',
    stat: 'Stone Bridge Middle School · FLL · Girl Scouts',
    desc: 'High school members run the Stone Bridge Middle School STEM Club (teaching Onshape CAD, 3D printing, and coding), mentor FIRST Lego League teams, host shop tours for local scouts, and help Girl Scout troops earn their Programming Badges.',
  },
  {
    eyebrow: 'FIRST & Civic Leadership',
    title: 'Hosting FMA & Building for the Nation',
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
    <div className="bg-white text-[#1f1f1f]">
      {/* 1. FULL-BLEED PHOTO HERO WITH KIDS INTERACTING WITH OUR ROBOT */}
      <PageHero
        image="/images/media/media_09.jpg"
        imageAlt="Kids in the community exploring and driving the FRC 1807 robot"
        imagePosition="object-[center_40%]"
        title="OUR IMPACT"
        subtitle={
          <>
            Redbird Robotics is about building robots—and even more, about{' '}
            <strong className="font-semibold text-white">teaching STEM skills</strong> and{' '}
            <strong className="font-semibold text-white">mentoring students</strong> into
            well-rounded leaders.
          </>
        }
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="mailto:1807frc@gmail.com" className="btn-primary w-full sm:w-auto">
              Request a Robot Demo
            </a>
            <Link to="/donate" className="btn-outline-light w-full sm:w-auto">
              Support Our Mission
            </Link>
          </div>
        }
      />

      {/* 2. THREE PILLARS OF COMMUNITY IMPACT & SPREADING FIRST */}
      <section className="border-b border-[#e4e4e4] bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <span className="eyebrow">Community Outreach</span>
            <h2 className="section-heading mt-1.5">Three Ways We Expand STEM Access</h2>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {threeCommunityPillars.map((pillar) => (
              <article
                key={pillar.title}
                className="flex flex-col border border-[#e4e4e4] bg-[#f7f7f7]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#111111]">
                  <img
                    src={assetUrl(pillar.image)}
                    alt={pillar.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t-4 border-t-[#FB0102] p-6">
                  <span className="eyebrow">{pillar.eyebrow}</span>
                  <h3 className="mt-1.5 text-xl font-bold text-[#1f1f1f]">{pillar.title}</h3>
                  <div className="mt-1.5 text-xs font-medium text-[#525252]">{pillar.stat}</div>
                  <p className="mt-3 text-sm leading-relaxed text-[#434343]">{pillar.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HARD ENGINEERING + SOFT LEADERSHIP & TEAMWORK */}
      <section className="border-b border-[#e4e4e4] bg-[#f7f7f7] py-16 sm:py-20">
        <div className="container-editorial">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="eyebrow">Mentorship &amp; Culture</span>
              <h2 className="section-heading mt-1.5">
                Hard Engineering Skills. Soft Leadership Skills.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#434343]">
                Inside our Allentown High School workshop, mentors guide students to solve real
                engineering problems—while giving them the ownership to lead subteams, communicate
                with sponsors, and collaborate under pressure.
              </p>

              <div className="mt-7 space-y-4">
                <div className="border border-[#e4e4e4] border-l-4 border-l-[#FB0102] bg-white p-5">
                  <div className="text-sm font-bold text-[#1f1f1f]">Hard Engineering Skills</div>
                  <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                    CAD modeling, CNC machining, electrical integration, Java controls, vision,
                    and quantitative match analytics.
                  </p>
                </div>
                <div className="border border-[#e4e4e4] border-l-4 border-l-[#1f1f1f] bg-white p-5">
                  <div className="text-sm font-bold text-[#1f1f1f]">
                    Soft Leadership &amp; Teamwork
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                    Public speaking, project management, peer mentoring, Gracious
                    Professionalism®, and resilient teamwork.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {[
                {
                  src: '/images/houston2023/houston-programming.jpg',
                  caption: 'Field-Side Software Debugging',
                },
                { src: '/images/media/media_04.jpg', caption: 'Mentor & Student Code Debugging' },
                {
                  src: '/images/houston2023/houston-alliance.jpg',
                  caption: 'Global Alliance Collaboration at Worlds',
                },
                {
                  src: '/images/houston2023/houston-school-sign.jpg',
                  caption: 'Upper Freehold Community Support',
                },
              ].map((img) => (
                <figure key={img.src} className="border border-[#e4e4e4] bg-white">
                  <div className="aspect-[4/3] overflow-hidden bg-[#111111]">
                    <img
                      src={assetUrl(img.src)}
                      alt={img.caption}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2.5 text-xs font-medium text-[#434343]">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BARACK OBAMA PRESIDENTIAL CENTER FEATURE */}
      <section className="border-b border-[#e4e4e4] bg-white py-16 sm:py-20">
        <div className="container-editorial">
          <div className="border border-[#e4e4e4] border-l-4 border-l-[#FB0102] bg-[#f7f7f7] lg:grid lg:grid-cols-12">
            <div className="bg-[#111111] lg:col-span-5">
              <img
                src={assetUrl('/images/flickr/photo_02.jpg')}
                alt="Redbird Robotics Workshop & Precision Fabrication"
                className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full lg:min-h-[300px]"
              />
            </div>
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <span className="eyebrow">2025 Fabrication Showcase</span>
              <h2 className="mt-1.5 text-2xl font-bold text-[#1f1f1f] sm:text-3xl">
                Barack Obama Presidential Center
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#434343]">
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
      <section className="bg-[#111111] py-16 text-white sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="eyebrow text-zinc-400">Alumni Outcomes</span>
              <h2 className="section-heading-light mt-1.5">Where Our Alumni Go</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
                Redbird Robotics graduates carry their engineering and leadership foundation into
                top universities, technical internships, and careers across engineering, finance,
                design, and public service.
              </p>
            </div>

            <a
              href="https://www.linkedin.com/company/frc1807/home/"
              target="_blank"
              rel="noreferrer"
              className="btn-outline-light shrink-0 self-start md:self-auto"
            >
              Connect on LinkedIn
            </a>
          </div>

          <div className="mt-6 border-l-4 border-[#FB0102] bg-[#181818] px-5 py-4 text-sm leading-relaxed text-zinc-300">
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
            <div className="border border-white/10 bg-[#161616] p-6 sm:p-8">
              <div className="text-xs font-bold tracking-[0.14em] text-[#FB0102] uppercase">
                Universities &amp; Programs
              </div>
              <ul className="mt-5 divide-y divide-white/10">
                {alumniSchools.map((s) => (
                  <li key={s.name} className="py-3">
                    <div className="text-sm font-bold text-white">{s.name}</div>
                    <div className="mt-0.5 text-xs text-zinc-400">{s.field}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-white/10 bg-[#161616] p-6 sm:p-8">
              <div className="text-xs font-bold tracking-[0.14em] text-[#B54B4B] uppercase">
                Employers, Internships &amp; Careers
              </div>
              <ul className="mt-5 divide-y divide-white/10">
                {alumniEmployers.map((e) => (
                  <li key={e.name} className="py-3">
                    <div className="text-sm font-bold text-white">{e.name}</div>
                    <div className="mt-0.5 text-xs text-zinc-400">{e.role}</div>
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
