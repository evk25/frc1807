import { useState, useMemo } from 'react';
import { FileCode2, RotateCcw, Sparkles, Plus, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  loadInitialRobots,
  loadAllMemberFileDocs,
  parseRobotDoc,
  parseMemberFileDoc,
  buildMembershipSeasonsFromDocs,
  type RobotDoc,
  type MemberFileDoc,
} from '../lib/markdown';

const initialRobot = loadInitialRobots()[0];
const initialMembers = loadAllMemberFileDocs();
const defaultDemoMember =
  initialMembers.find((m) => m.slug === 'aryan_khanna') ?? initialMembers[0];

const newStudentDemoRaw = `---
name: Jordan Rivera
headshot: ""
profile-bio: Incoming freshman joining the Programming and Build subteams for the 2027–2028 season.
seasons:
- year: 2028
  category: leadership
  season-role: Rookie Programming Lead
  subteam: Programming
  contributions: Built autonomous drive routines and vision telemetry dashboard.
- year: 2026
  category: member
  season-role: Member
  subteam: Programming
  contributions: Assisted with sensor wiring and subsystem testing.
---
`;

export default function DemoPage() {
  const [tab, setTab] = useState<'robot' | 'membership'>('robot');

  // Robot live state
  const [robotDoc, setRobotDoc] = useState<RobotDoc>(initialRobot);
  const [robotError, setRobotError] = useState<string | null>(null);

  // Per-person member live state
  const [memberDocs, setMemberDocs] = useState<MemberFileDoc[]>(initialMembers);
  const [activeMemberSlug, setActiveMemberSlug] = useState<string>(defaultDemoMember?.slug ?? '');
  const [memError, setMemError] = useState<string | null>(null);

  const activeMemberDoc =
    memberDocs.find((m) => m.slug === activeMemberSlug) ?? memberDocs[0];

  const derivedSeasons = useMemo(
    () => buildMembershipSeasonsFromDocs(memberDocs),
    [memberDocs]
  );
  const latestSeason = derivedSeasons[0];
  const pastSeasons = derivedSeasons.slice(1);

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

  const onMemberEdit = (nextRaw: string) => {
    if (!activeMemberDoc) return;
    try {
      const parsed = parseMemberFileDoc(
        activeMemberDoc.slug,
        activeMemberDoc.filePath,
        nextRaw
      );
      setMemError(null);
      setMemberDocs((prev) =>
        prev.map((m) => (m.slug === activeMemberDoc.slug ? parsed : m))
      );
    } catch (err) {
      setMemError(err instanceof Error ? err.message : 'YAML syntax error');
      setMemberDocs((prev) =>
        prev.map((m) => (m.slug === activeMemberDoc.slug ? { ...m, raw: nextRaw } : m))
      );
    }
  };

  const addNewStudentFile = () => {
    const slug = 'jordan_rivera';
    if (!memberDocs.some((m) => m.slug === slug)) {
      const created = parseMemberFileDoc(
        slug,
        'content/membership/class-of-2030/jordan_rivera.md',
        newStudentDemoRaw
      );
      setMemberDocs((prev) => [created, ...prev]);
    }
    setActiveMemberSlug(slug);
  };

  return (
    <div className="bg-black text-white">
      <section className="border-b border-white/10 bg-engineering-grid py-14">
        <div className="container-editorial">
          <div className="inline-flex items-center gap-2 bg-[#FB0102]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#FB0102] uppercase">
            <FileCode2 className="h-3.5 w-3.5" />
            Mentor &amp; Student CMS Sandbox
          </div>
          <h1 className="mt-4 font-display text-4xl text-white sm:text-5xl">
            MARKDOWN EDITING DEMO
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">
            This standalone sandbox demonstrates how students update Robots and individual Member
            profiles by editing plain-text <code className="font-mono text-[#fca5a5]">.md</code>{' '}
            files in <code className="font-mono text-[#fca5a5]">content/</code> — without touching
            React, HTML, or CSS. Every student or mentor has a single file organized under{' '}
            <code className="font-mono text-[#fca5a5]">content/membership/class-of-20XX/</code> or{' '}
            <code className="font-mono text-[#fca5a5]">content/membership/mentors/</code>.
          </p>

          <div className="mt-6 inline-flex border border-white/15 bg-zinc-950 p-1">
            <button
              type="button"
              onClick={() => setTab('robot')}
              className={`px-4 py-2 text-xs font-bold tracking-wider uppercase transition ${
                tab === 'robot' ? 'bg-[#FB0102] text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Robot Page (.md) Example
            </button>
            <button
              type="button"
              onClick={() => setTab('membership')}
              className={`px-4 py-2 text-xs font-bold tracking-wider uppercase transition ${
                tab === 'membership' ? 'bg-[#FB0102] text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Single Member File (.md) Example
            </button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-editorial">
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
                      className="inline-flex items-center gap-1 bg-white/10 px-2.5 py-1 text-xs text-white hover:bg-white/20"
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
                      className="inline-flex items-center gap-1 border border-white/15 px-2.5 py-1 text-xs text-zinc-300 hover:text-white"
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
                <div className="text-[11px] font-bold tracking-widest text-[#FB0102] uppercase">
                  Live Rendered Output
                </div>
                <h2 className="mt-2 font-display text-3xl text-white">
                  {robotDoc.data.year} · {robotDoc.data.name || robotDoc.data.game}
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
                  className="md-prose md-prose-dark mt-4"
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
                    {activeMemberDoc?.filePath}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={addNewStudentFile}
                      className="inline-flex items-center gap-1 bg-[#FB0102] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#d80102]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add New Student (.md)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMemberDocs(initialMembers);
                        setActiveMemberSlug(defaultDemoMember?.slug ?? '');
                        setMemError(null);
                      }}
                      className="inline-flex items-center gap-1 border border-white/15 px-2.5 py-1 text-xs text-zinc-300 hover:text-white"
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
                      One file per member — seasons &amp; robot links assemble automatically
                    </span>
                  )}
                </div>
                <textarea
                  value={activeMemberDoc?.raw ?? ''}
                  onChange={(e) => onMemberEdit(e.target.value)}
                  spellCheck={false}
                  rows={22}
                  className="w-full flex-1 resize-none bg-black p-4 font-mono text-xs leading-6 text-zinc-100 focus:outline-none"
                />
              </div>

              {/* Live Member & Auto-Assembled Season Preview */}
              <div className="space-y-6 border border-white/15 bg-zinc-950 p-6">
                {activeMemberDoc && (
                  <div className="border-b border-white/10 pb-5">
                    <div className="text-[11px] font-bold tracking-widest text-[#FB0102] uppercase">
                      Live Member Profile Preview
                    </div>
                    <div className="mt-3 flex items-start gap-4">
                      {activeMemberDoc.data.headshot ? (
                        <img
                          src={activeMemberDoc.data.headshot}
                          alt={activeMemberDoc.data.name}
                          className="h-14 w-14 shrink-0 border border-white/20 object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-white/20 bg-black font-display text-sm text-zinc-400">
                          {activeMemberDoc.data.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h2 className="text-xl font-bold text-white">
                          {activeMemberDoc.data.name}
                        </h2>
                        <div className="text-xs text-[#FB0102]">
                          {activeMemberDoc.data.seasons[0]?.role} ·{' '}
                          {activeMemberDoc.data.gradYear || activeMemberDoc.data.since}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                          {activeMemberDoc.data.bio}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {latestSeason && (
                  <div>
                    <div className="text-[11px] font-bold tracking-widest text-zinc-400 uppercase">
                      Auto-Assembled Latest Season ({latestSeason.data.seasonLabel})
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {latestSeason.data.members.slice(0, 4).map((m) => (
                        <div
                          key={`${m.name}-${m.role}`}
                          className="border border-white/10 bg-black px-3 py-2.5 text-xs"
                        >
                          <div className="font-bold text-white">{m.name}</div>
                          <div className="text-[11px] text-[#FB0102]">{m.role}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-t border-white/10 pt-4">
                  <div className="text-[11px] font-bold tracking-widest text-zinc-400 uppercase">
                    Derived Past Seasons ({pastSeasons.length})
                  </div>
                  <div className="mt-2.5 space-y-2 text-xs text-zinc-400">
                    {pastSeasons.map((s) => (
                      <div key={s.slug} className="border border-white/10 bg-black px-3 py-2">
                        <span className="font-semibold text-white">{s.data.seasonLabel}</span> —{' '}
                        {s.data.members.length} linked member profiles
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
