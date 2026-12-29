import { useState, useMemo } from 'react';
import { FileCode2, RotateCcw, Sparkles, Plus, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  loadInitialRobots,
  loadInitialMembershipSeasons,
  parseRobotDoc,
  parseMembershipDoc,
  type RobotDoc,
  type MembershipSeasonDoc,
} from '../lib/markdown';

const initialRobot = loadInitialRobots()[0];
const initialMembership = loadInitialMembershipSeasons();

const nextSeasonDemoRaw = `---
year: 2028
seasonLabel: "2027–2028 Season (Simulated)"
game: "2028 FRC Season"
summary: "Added live! Because year: 2028 is now highest, this roster promotes to the top rich-card view while 2026–2027 condenses into the abbreviated past-years archive."
members:
  - name: "Ed Kohler"
    category: "mentor"
    role: "Lead Advisor"
    subteam: "All Subteams"
    since: "Mentor since 2013"
    headshot: "/images/people/ed-kohler.jpg"
    bio: "Continuing as Lead Advisor."
    links: []
    projects: [{ label: "2026 REBUILT", robotSlug: "2026-rebuilt" }]
  - name: "Haley DeCaro"
    category: "leadership"
    role: "Team Captain"
    subteam: "Build"
    gradYear: "Class of 2028"
    headshot: "/images/people/haley-decaro.jpg"
    bio: "Promoted to Team Captain in this simulated 2027–2028 file."
    links: []
    projects: [{ label: "2026 REBUILT", robotSlug: "2026-rebuilt" }]
  - name: "Tamia Henderson"
    category: "member"
    role: "Member"
    subteam: "Build"
    gradYear: "Class of 2029"
    headshot: ""
    bio: "Returning build subteam member."
    links: []
    projects: []
---
`;

export default function DemoPage() {
  const [tab, setTab] = useState<'robot' | 'membership'>('robot');

  // Robot live state
  const [robotDoc, setRobotDoc] = useState<RobotDoc>(initialRobot);
  const [robotError, setRobotError] = useState<string | null>(null);

  // Membership live state
  const [seasons, setSeasons] = useState<MembershipSeasonDoc[]>(initialMembership);
  const [activeMemSlug, setActiveMemSlug] = useState<string>(initialMembership[0]?.slug ?? '');
  const [memError, setMemError] = useState<string | null>(null);

  const sortedSeasons = useMemo(
    () => [...seasons].sort((a, b) => b.data.year - a.data.year),
    [seasons]
  );
  const latestSeason = sortedSeasons[0];
  const pastSeasons = sortedSeasons.slice(1);
  const activeMemDoc = seasons.find((s) => s.slug === activeMemSlug) ?? latestSeason;

  const onRobotEdit = (nextRaw: string) => {
    try {
      const parsed = parseRobotDoc(robotDoc.slug, robotDoc.filePath, nextRaw);
      setRobotError(null);
      setRobotDoc(parsed);
    } catch (err) {
      setRobotError(err instanceof Error ? err.message : 'YAML syntax error');
      setRobotDoc((prev) => ({ ...prev, raw: nextRaw }));
    }
  };

  const onMemEdit = (nextRaw: string) => {
    if (!activeMemDoc) return;
    try {
      const parsed = parseMembershipDoc(activeMemDoc.slug, activeMemDoc.filePath, nextRaw);
      setMemError(null);
      setSeasons((prev) => prev.map((s) => (s.slug === activeMemDoc.slug ? parsed : s)));
    } catch (err) {
      setMemError(err instanceof Error ? err.message : 'YAML syntax error');
      setSeasons((prev) =>
        prev.map((s) => (s.slug === activeMemDoc.slug ? { ...s, raw: nextRaw } : s))
      );
    }
  };

  const addNextSeason = () => {
    const slug = '2027-2028';
    if (!seasons.some((s) => s.slug === slug)) {
      const created = parseMembershipDoc(slug, 'content/membership/2027-2028.md', nextSeasonDemoRaw);
      setSeasons((prev) => [created, ...prev]);
    }
    setActiveMemSlug(slug);
  };

  return (
    <div className="bg-black text-white">
      <section className="border-b border-white/10 bg-engineering-grid py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-sm bg-[#FB0102]/15 px-3 py-1 font-mono text-xs text-[#FB0102] uppercase">
            <FileCode2 className="h-3.5 w-3.5" />
            Mentor &amp; Student CMS Sandbox
          </div>
          <h1 className="mt-4 font-display text-4xl text-white sm:text-5xl">
            MARKDOWN EDITING DEMO
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">
            This standalone sandbox demonstrates how students update the Robots and Membership
            pages by editing plain-text <code className="font-mono text-[#fca5a5]">.md</code> files
            in <code className="font-mono text-[#fca5a5]">content/</code> — without touching React,
            HTML, or CSS. None of these developer controls appear on the public pages.
          </p>

          <div className="mt-6 inline-flex rounded-sm border border-white/15 bg-zinc-950 p-1">
            <button
              type="button"
              onClick={() => setTab('robot')}
              className={`rounded-sm px-4 py-2 text-xs font-bold tracking-wider uppercase transition ${
                tab === 'robot' ? 'bg-[#FB0102] text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Robot Page (.md) Example
            </button>
            <button
              type="button"
              onClick={() => setTab('membership')}
              className={`rounded-sm px-4 py-2 text-xs font-bold tracking-wider uppercase transition ${
                tab === 'membership' ? 'bg-[#FB0102] text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Membership Auto-Sort (.md) Example
            </button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {tab === 'robot' ? (
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Editor */}
              <div className="flex flex-col border border-white/15 bg-zinc-950">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black px-4 py-3">
                  <span className="font-mono text-xs text-[#fca5a5]">{robotDoc.filePath}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onRobotEdit(
                          robotDoc.raw.replace(
                            /tagline:\s*".*?"/,
                            'tagline: "Updated live by a student in 5 seconds — zero web dev!"'
                          )
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-sm bg-white/10 px-2.5 py-1 text-xs text-white hover:bg-white/20"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#FB0102]" />
                      Try Sample Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRobotDoc(initialRobot);
                        setRobotError(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-sm border border-white/15 px-2.5 py-1 text-xs text-zinc-300 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                </div>
                <div className="border-b border-white/10 px-4 py-2 text-xs">
                  {robotError ? (
                    <span className="inline-flex items-center gap-1.5 text-amber-400">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {robotError}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Valid YAML &amp; Markdown — live preview synced
                    </span>
                  )}
                </div>
                <textarea
                  value={robotDoc.raw}
                  onChange={(e) => onRobotEdit(e.target.value)}
                  spellCheck={false}
                  rows={22}
                  className="w-full flex-1 resize-none bg-black p-4 font-mono text-xs leading-6 text-zinc-100 focus:outline-none"
                />
              </div>

              {/* Live Rendered Preview */}
              <div className="border border-white/15 bg-zinc-950 p-6">
                <div className="font-mono text-[11px] tracking-widest text-[#FB0102] uppercase">
                  Live Rendered Output
                </div>
                <h2 className="mt-2 font-display text-3xl text-white">
                  {robotDoc.data.year} · {robotDoc.data.game}
                </h2>
                <p className="mt-2 text-sm text-zinc-300">{robotDoc.data.tagline}</p>
                <div className="mt-4 grid grid-cols-3 gap-3 border-y border-white/10 py-3 font-mono text-xs">
                  <div>
                    <span className="text-zinc-500">Record: </span>
                    <span className="text-white">{robotDoc.data.record}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Rank: </span>
                    <span className="text-white">{robotDoc.data.districtRank}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Awards: </span>
                    <span className="text-[#FB0102]">{robotDoc.data.awards.length}</span>
                  </div>
                </div>
                <div
                  className="md-prose mt-4"
                  dangerouslySetInnerHTML={{ __html: robotDoc.html }}
                />
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Editor */}
              <div className="flex flex-col border border-white/15 bg-zinc-950">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black px-4 py-3">
                  <span className="font-mono text-xs text-[#fca5a5]">
                    {activeMemDoc?.filePath}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={addNextSeason}
                      className="inline-flex items-center gap-1 rounded-sm bg-[#FB0102] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#d80102]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add 2027–2028 (.md)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSeasons(initialMembership);
                        setActiveMemSlug(initialMembership[0]?.slug ?? '');
                        setMemError(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-sm border border-white/15 px-2.5 py-1 text-xs text-zinc-300 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </button>
                  </div>
                </div>
                <div className="border-b border-white/10 px-4 py-2 text-xs">
                  {memError ? (
                    <span className="inline-flex items-center gap-1.5 text-amber-400">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {memError}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Identical schema across years — highest year auto-promotes to top
                    </span>
                  )}
                </div>
                <textarea
                  value={activeMemDoc?.raw ?? ''}
                  onChange={(e) => onMemEdit(e.target.value)}
                  spellCheck={false}
                  rows={22}
                  className="w-full flex-1 resize-none bg-black p-4 font-mono text-xs leading-6 text-zinc-100 focus:outline-none"
                />
              </div>

              {/* Live Auto-Sort Preview */}
              <div className="space-y-6 border border-white/15 bg-zinc-950 p-6">
                <div>
                  <div className="font-mono text-[11px] tracking-widest text-[#FB0102] uppercase">
                    Promoted Top Section (With Headshots)
                  </div>
                  <h2 className="mt-1 font-display text-2xl text-white">
                    {latestSeason.data.seasonLabel}
                  </h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {latestSeason.data.members.slice(0, 4).map((m) => (
                      <div
                        key={m.name}
                        className="flex items-center gap-3 border border-white/10 bg-black p-3"
                      >
                        {m.headshot ? (
                          <img
                            src={m.headshot}
                            alt={m.name}
                            className="h-10 w-10 rounded-sm object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-zinc-900 font-display text-xs text-zinc-400">
                            {m.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-white">{m.name}</div>
                          <div className="truncate text-[11px] text-[#FB0102]">{m.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <div className="font-mono text-[11px] tracking-widest text-zinc-400 uppercase">
                    Abbreviated Past Seasons (No Pictures)
                  </div>
                  <div className="mt-3 space-y-3">
                    {pastSeasons.map((s) => (
                      <div key={s.slug} className="border border-white/10 bg-black p-3.5 text-xs">
                        <div className="font-display text-sm text-white">{s.data.seasonLabel}</div>
                        <p className="mt-1 text-zinc-400">
                          {s.data.members
                            .filter((m) => m.category === 'leadership')
                            .map((l) => `${l.name} (${l.role})`)
                            .join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
