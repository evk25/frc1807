import { Link } from 'react-router-dom';
import {
  Compass,
  Wrench,
  Cog,
  Zap,
  Code2,
  BarChart3,
  Megaphone,
  ArrowRight,
} from 'lucide-react';
import {
  loadInitialTeamFile,
  parseFrontmatterMarkdown,
  type SubteamsFrontmatter,
} from '../lib/markdown';

const subteamsFile = loadInitialTeamFile('subteams.md');
const subteamsParsed = parseFrontmatterMarkdown<SubteamsFrontmatter>(subteamsFile.raw);

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  compass: Compass,
  wrench: Wrench,
  cog: Cog,
  zap: Zap,
  code: Code2,
  'bar-chart': BarChart3,
  megaphone: Megaphone,
};

export default function TeamPage() {
  const subteamsList = Array.isArray(subteamsParsed.data.subteams)
    ? subteamsParsed.data.subteams
    : [];

  return (
    <div className="bg-black text-white">
      {/* Header */}
      <section className="border-b border-white/10 bg-engineering-grid py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-[#FB0102] uppercase">
                How We Operate · Allentown High School
              </p>
              <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl lg:text-6xl">
                SUBTEAMS
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
                {subteamsParsed.data.intro}
              </p>
            </div>

            <Link
              to="/membership"
              className="inline-flex items-center gap-2 self-start rounded-sm bg-[#FB0102] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#d80102] lg:self-auto"
            >
              Meet Our Members &amp; Mentors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Team Action Photo Strip */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { src: '/images/team1807/wp_01.png', label: 'Full Team & Awards' },
              { src: '/images/team1807/wp_03.jpg', label: 'Programming & Controls' },
              { src: '/images/team1807/wp_16.jpg', label: 'Shop & Fabrication' },
              { src: '/images/team1807/wp_23.jpg', label: 'Competition Driver Station' },
            ].map((item) => (
              <div key={item.src} className="overflow-hidden border border-white/10 bg-black">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.label}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-3 py-2 font-mono text-[11px] text-zinc-300">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subteams Grid */}
      <section className="bg-zinc-950 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <span className="font-mono text-xs tracking-widest text-[#B54B4B] uppercase">
              Engineering &amp; Operations
            </span>
            <h2 className="mt-1 font-display text-3xl text-white">SEVEN SPECIALIZED SUBTEAMS</h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subteamsList.map((st, idx) => {
              const Icon = iconMap[st.icon] ?? Wrench;
              return (
                <div
                  key={`${st.name}-${idx}`}
                  className="flex flex-col justify-between border border-white/10 bg-black p-6 transition hover:border-[#FB0102]/60"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#FB0102]/10 text-[#FB0102]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg text-white">{st.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{st.focus}</p>
                  </div>

                  {Array.isArray(st.tools) && st.tools.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                      {st.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-sm bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            className="md-prose mt-10 max-w-4xl border border-white/10 bg-black p-7"
            dangerouslySetInnerHTML={{ __html: subteamsParsed.html }}
          />
        </div>
      </section>
    </div>
  );
}
