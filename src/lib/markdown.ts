import yaml from 'js-yaml';
import { marked } from 'marked';
import { assetUrl } from './assets';

export interface RobotBanner {
  title: string;
  event: string;
}

export interface RobotFrontmatter {
  year: number;
  teamNumber?: number;
  game: string;
  name: string;
  era?: string;
  tagline: string;
  seasonSummary?: string;
  featured?: boolean;
  isPlaceholder?: boolean;
  image?: string;
  record: string;
  overallRecord?: string;
  districtRank: string;
  districtPoints?: number | null;
  worldDivision?: string;
  drivetrain: string;
  weight: string;
  dimensions: string;
  codeUrl?: string;
  tbaUrl?: string;
  videoUrl?: string;
  cadUrl?: string;
  events: string[];
  banners: RobotBanner[];
  awards: string[];
  sponsors: SponsorEntry[];
}

export interface RobotDoc {
  slug: string;
  filePath: string;
  raw: string;
  data: RobotFrontmatter;
  body: string;
  html: string;
}

export interface SubteamItem {
  name: string;
  lead: string;
  icon: string;
  focus: string;
  tools: string[];
}

export interface SubteamsFrontmatter {
  title: string;
  season: string;
  intro: string;
  subteams: SubteamItem[];
}

export interface StudentLeader {
  name: string;
  role: string;
  subteam: string;
  gradYear: string;
  bio: string;
}

export interface MentorGroup {
  name: string;
  role: string;
  specialty: string;
}

export interface LeadershipFrontmatter {
  title: string;
  season: string;
  studentLeaders: StudentLeader[];
  mentors: MentorGroup[];
}

/* Uniform Membership Source Schema — identical across every season */
export interface MemberLink {
  label: string;
  url: string;
}

export interface MemberProject {
  label: string;
  robotSlug?: string;
  url?: string;
}

export interface MemberBlogEntry {
  title: string;
  date: string;
  summary: string;
  url?: string;
}

export type MemberCategory =
  | 'active-head-mentor'
  | 'active-mentor'
  | 'head-mentor'
  | 'mentor'
  | 'leadership'
  | 'drive-team'
  | 'member';

export interface MemberRecord {
  name: string;
  category: MemberCategory;
  role: string;
  subteam: string;
  gradYear?: string;
  since?: string;
  headshot?: string;
  bio?: string;
  links?: MemberLink[];
  projects?: MemberProject[];
  blogEntries?: MemberBlogEntry[];
  seasonCount?: number;
  activeMentorSeasonCount?: number;
}

export interface MemberSeasonEntry {
  year: number;
  seasonLabel: string;
  game: string;
  category: MemberCategory;
  role: string;
  subteam: string;
  contributions?: string;
  robotSlug?: string;
}

export interface RawMemberSeasonFrontmatter {
  year: number;
  seasonLabel?: string;
  game?: string;
  category?: string;
  role?: string;
  'season-role'?: string;
  subteam?: string;
  contributions?: string;
  robotSlug?: string;
}

export interface MemberFileFrontmatter {
  name: string;
  type?: 'student' | 'mentor' | string;
  gradYear?: string;
  since?: string;
  headshot?: string;
  bio?: string;
  'profile-bio'?: string;
  links?: MemberLink[];
  projects?: MemberProject[];
  blogEntries?: MemberBlogEntry[];
  seasons: RawMemberSeasonFrontmatter[];
}

export interface MemberFileDoc {
  slug: string;
  filePath: string;
  raw: string;
  data: Omit<MemberFileFrontmatter, 'seasons'> & { seasons: MemberSeasonEntry[] };
  body: string;
  html: string;
}

export interface AggregatedMemberProfile {
  slug: string;
  filePath?: string;
  name: string;
  latestCategory: MemberCategory;
  latestRole: string;
  latestSubteam: string;
  gradYear?: string;
  since?: string;
  headshot?: string;
  bio?: string;
  links: MemberLink[];
  projects: MemberProject[];
  blogEntries: MemberBlogEntry[];
  seasons: MemberSeasonEntry[];
}

export function slugifyMemberName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '_');
}

export interface MembershipSeasonFrontmatter {
  year: number;
  seasonLabel: string;
  game: string;
  summary?: string;
  members: MemberRecord[];
}

export interface MembershipSeasonDoc {
  slug: string;
  filePath: string;
  raw: string;
  data: MembershipSeasonFrontmatter;
  body: string;
  html: string;
}

export interface SponsorEntry {
  name: string;
  tier: 'Gold' | 'Silver' | 'Bronze' | 'Local';
  logo?: string;
  url?: string;
}

export interface SponsorSeason {
  year: number;
  label: string;
  sponsors: SponsorEntry[];
}

export interface SponsorsFrontmatter {
  seasons: SponsorSeason[];
}

export interface BlogPostFrontmatter {
  title: string;
  date: string;
  author: string;
  categories: string[];
  robotSlug?: string;
  coverImage?: string;
  summary?: string;
  archiveUrl?: string;
}

export interface BlogPostDoc {
  slug: string;
  filePath: string;
  raw: string;
  data: BlogPostFrontmatter;
  body: string;
  html: string;
}

export interface ParsedMarkdown<T> {
  data: T;
  body: string;
  html: string;
}

export function parseFrontmatterMarkdown<T>(raw: string): ParsedMarkdown<T> {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return {
      data: {} as T,
      body: raw,
      html: marked.parse(raw, { async: false }) as string,
    };
  }
  const [, frontmatterStr, body] = match;
  const parsed = (yaml.load(frontmatterStr) ?? {}) as T;
  const html = marked.parse(body, { async: false }) as string;
  return { data: parsed, body, html };
}

// Automatically import all robot Markdown files from /content/robots/*.md
const robotModules = import.meta.glob('/content/robots/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function normalizeBanners(rawBanners: unknown): RobotBanner[] {
  if (!Array.isArray(rawBanners)) return [];
  return rawBanners
    .map((item): RobotBanner | null => {
      if (typeof item === 'string') {
        const parts = item.split(/\s+[—–-]\s+/);
        if (parts.length >= 2) {
          return { title: parts[0].trim(), event: parts.slice(1).join(' — ').trim() };
        }
        return { title: 'Award', event: item.trim() };
      }
      if (item && typeof item === 'object' && 'title' in item && 'event' in item) {
        return {
          title: String((item as RobotBanner).title),
          event: String((item as RobotBanner).event),
        };
      }
      return null;
    })
    .filter((b): b is RobotBanner => b !== null);
}

export function parseRobotDoc(slug: string, filePath: string, raw: string): RobotDoc {
  const parsed = parseFrontmatterMarkdown<RobotFrontmatter>(raw);
  const rawPts = parsed.data.districtPoints;
  return {
    slug,
    filePath,
    raw,
    data: {
      year: Number(parsed.data.year) || 2026,
      teamNumber: parsed.data.teamNumber ? Number(parsed.data.teamNumber) : 1807,
      game: parsed.data.game || 'FRC Season',
      name: parsed.data.name ?? '',
      era: parsed.data.era || '',
      tagline: parsed.data.tagline || '',
      seasonSummary: parsed.data.seasonSummary || '',
      featured: Boolean(parsed.data.featured),
      isPlaceholder: Boolean(parsed.data.isPlaceholder),
      image: assetUrl(parsed.data.image || ''),
      record: parsed.data.record || '—',
      overallRecord: parsed.data.overallRecord || '',
      districtRank: parsed.data.districtRank || '—',
      districtPoints: typeof rawPts === 'number' ? rawPts : null,
      worldDivision: parsed.data.worldDivision || '',
      drivetrain: parsed.data.drivetrain || '',
      weight: parsed.data.weight || '',
      dimensions: parsed.data.dimensions || '',
      codeUrl: parsed.data.codeUrl || '',
      tbaUrl: parsed.data.tbaUrl || '',
      videoUrl: parsed.data.videoUrl || '',
      cadUrl: parsed.data.cadUrl || '',
      events: Array.isArray(parsed.data.events) ? parsed.data.events : [],
      banners: normalizeBanners(parsed.data.banners),
      awards: Array.isArray(parsed.data.awards) ? parsed.data.awards : [],
      sponsors: Array.isArray(parsed.data.sponsors)
        ? parsed.data.sponsors.map((sp) => ({ ...sp, logo: assetUrl(sp.logo) }))
        : [],
    },
    body: parsed.body,
    html: parsed.html,
  };
}

export function loadInitialRobots(): RobotDoc[] {
  return Object.entries(robotModules)
    .map(([path, raw]) => {
      const slug = path.split('/').pop()?.replace(/\.md$/, '') ?? path;
      return parseRobotDoc(slug, path.replace(/^\//, ''), raw);
    })
    .sort((a, b) => {
      if (b.data.year !== a.data.year) return b.data.year - a.data.year;
      return (a.data.teamNumber ?? 1807) - (b.data.teamNumber ?? 1807);
    });
}

// Automatically import team Markdown files from /content/team/*.md
const teamModules = import.meta.glob('/content/team/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function loadInitialTeamFile(filename: 'subteams.md' | 'leadership.md'): {
  filePath: string;
  raw: string;
} {
  const key = `/content/team/${filename}`;
  return {
    filePath: `content/team/${filename}`,
    raw: teamModules[key] ?? '',
  };
}

// Automatically import per-person membership Markdown files from /content/membership/**/*.md
const memberModules = import.meta.glob('/content/membership/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function normalizeMemberCategory(
  rawCategory: string | undefined,
  role: string,
  isMentor: boolean
): MemberCategory {
  const c = (rawCategory ?? '').trim().toLowerCase();
  if (c === 'active-head-mentor' || c === 'active head mentor' || c === 'active_head_mentor') {
    return 'active-head-mentor';
  }
  if (c === 'active-mentor' || c === 'active mentor' || c === 'active_mentor') {
    return 'active-mentor';
  }
  if (c === 'head-mentor' || c === 'head mentor' || c === 'head_mentor') return 'head-mentor';
  if (c === 'mentor' || c.includes('mentor')) return 'mentor';
  if (c === 'drive-team' || c === 'drive team' || c === 'drive_team' || c === 'driveteam') {
    return 'drive-team';
  }
  if (c === 'leadership' || c === 'lead' || c === 'captain') return 'leadership';
  if (c === 'member') return 'member';
  if (c === 'student') {
    return /captain|lead/i.test(role) ? 'leadership' : 'member';
  }
  return isMentor ? 'mentor' : /captain|lead/i.test(role) ? 'leadership' : 'member';
}

let cachedRobotsByYear: Map<number, RobotDoc> | null = null;
function getPrimaryRobotByYear(): Map<number, RobotDoc> {
  if (!cachedRobotsByYear) {
    cachedRobotsByYear = new Map();
    for (const r of loadInitialRobots()) {
      if ((r.data.teamNumber ?? 1807) === 1807 && !cachedRobotsByYear.has(r.data.year)) {
        cachedRobotsByYear.set(r.data.year, r);
      }
    }
  }
  return cachedRobotsByYear;
}

export function parseMemberFileDoc(
  slug: string,
  filePath: string,
  raw: string
): MemberFileDoc {
  const parsed = parseFrontmatterMarkdown<MemberFileFrontmatter>(raw);
  const robotsByYear = getPrimaryRobotByYear();
  const isMentor =
    filePath.includes('/mentors/') ||
    String(parsed.data.type ?? '')
      .toLowerCase()
      .includes('mentor');

  const classMatch = filePath.match(/class-of-(\d{4})/);
  const inferredGradYear = classMatch ? `Class of ${classMatch[1]}` : '';

  const seasons: MemberSeasonEntry[] = Array.isArray(parsed.data.seasons)
    ? [...parsed.data.seasons]
        .map((s) => {
          const year = Number(s.year) || 2027;
          const matchedRobot = robotsByYear.get(year);
          const rawRole = s['season-role'] !== undefined ? s['season-role'] : s.role;
          const role = rawRole !== undefined ? rawRole : isMentor ? 'Mentor' : 'Member';
          const category = normalizeMemberCategory(s.category, role, isMentor);
          return {
            year,
            seasonLabel: s.seasonLabel || `${year - 1}–${year} Season`,
            game: s.game || matchedRobot?.data.game || '',
            category,
            role,
            subteam: s.subteam !== undefined ? s.subteam : 'Team 1807',
            contributions: s.contributions || '',
            robotSlug: s.robotSlug || matchedRobot?.slug,
          };
        })
        .sort((a, b) => b.year - a.year)
    : [];

  // Merge explicit projects with auto-derived season robots (deduplicated)
  const mergedProjects: MemberProject[] = [];
  for (const proj of parsed.data.projects ?? []) {
    if (!proj) continue;
    const exists = mergedProjects.some((p) =>
      proj.robotSlug ? p.robotSlug === proj.robotSlug : p.label === proj.label && p.url === proj.url
    );
    if (!exists) mergedProjects.push(proj);
  }
  for (const s of seasons) {
    if (!s.robotSlug) continue;
    if (!mergedProjects.some((p) => p.robotSlug === s.robotSlug)) {
      const matchedRobot = robotsByYear.get(s.year);
      mergedProjects.push({
        label: matchedRobot
          ? `${matchedRobot.data.year} ${matchedRobot.data.game}`
          : `${s.year} ${s.game}`.trim(),
        robotSlug: s.robotSlug,
      });
    }
  }

  return {
    slug,
    filePath,
    raw,
    data: {
      name: parsed.data.name || slug,
      type: isMentor ? 'mentor' : 'student',
      gradYear: parsed.data.gradYear || inferredGradYear,
      since: parsed.data.since || '',
      headshot: assetUrl(parsed.data.headshot || ''),
      bio: parsed.data['profile-bio'] || parsed.data.bio || '',
      links: Array.isArray(parsed.data.links) ? parsed.data.links : [],
      projects: mergedProjects,
      blogEntries: Array.isArray(parsed.data.blogEntries) ? parsed.data.blogEntries : [],
      seasons,
    },
    body: parsed.body,
    html: parsed.html,
  };
}

export function loadAllMemberFileDocs(): MemberFileDoc[] {
  return Object.entries(memberModules)
    .map(([path, raw]) => {
      const filenameSlug = path.split('/').pop()?.replace(/\.md$/, '') ?? path;
      const doc = parseMemberFileDoc(filenameSlug, path.replace(/^\//, ''), raw);
      const canonicalSlug = slugifyMemberName(doc.data.name) || filenameSlug;
      return { ...doc, slug: canonicalSlug };
    })
    .sort((a, b) => a.data.name.localeCompare(b.data.name));
}

export function loadAllMemberProfiles(): AggregatedMemberProfile[] {
  return loadAllMemberFileDocs().map((doc) => {
    const latest = doc.data.seasons[0];
    return {
      slug: doc.slug,
      filePath: doc.filePath,
      name: doc.data.name,
      latestCategory:
        latest?.category ?? (doc.data.type === 'mentor' ? 'mentor' : 'member'),
      latestRole:
        latest?.role ?? (doc.data.type === 'mentor' ? 'Mentor' : 'Member'),
      latestSubteam: latest?.subteam ?? 'Team 1807',
      gradYear: doc.data.gradYear || undefined,
      since: doc.data.since || undefined,
      headshot: doc.data.headshot || undefined,
      bio: doc.data.bio || undefined,
      links: doc.data.links ?? [],
      projects: doc.data.projects ?? [],
      blogEntries: doc.data.blogEntries ?? [],
      seasons: doc.data.seasons,
    };
  });
}

export function buildMembershipSeasonsFromDocs(docs: MemberFileDoc[]): MembershipSeasonDoc[] {
  const byYear = new Map<
    number,
    { seasonLabel: string; game: string; members: MemberRecord[] }
  >();

  for (const doc of docs) {
    for (const s of doc.data.seasons) {
      let bucket = byYear.get(s.year);
      if (!bucket) {
        bucket = {
          seasonLabel: s.seasonLabel || `${s.year - 1}–${s.year} Season`,
          game: s.game || '',
          members: [],
        };
        byYear.set(s.year, bucket);
      } else {
        if (!bucket.game && s.game) bucket.game = s.game;
      }

      const activeMentorSeasonCount = doc.data.seasons.filter(
        (se) => se.category === 'active-head-mentor' || se.category === 'active-mentor'
      ).length;

      bucket.members.push({
        name: doc.data.name,
        category: s.category,
        role: s.role,
        subteam: s.subteam,
        gradYear: doc.data.gradYear || undefined,
        since: doc.data.since || undefined,
        headshot: doc.data.headshot || undefined,
        bio: doc.data.bio || undefined,
        links: doc.data.links ?? [],
        projects: doc.data.projects ?? [],
        blogEntries: doc.data.blogEntries ?? [],
        seasonCount: doc.data.seasons.length,
        activeMentorSeasonCount,
      });
    }
  }

  return Array.from(byYear.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, bucket]) => {
      const slug = `${year - 1}-${year}`;
      return {
        slug,
        filePath: `content/membership/ (${bucket.members.length} member files)`,
        raw: '',
        data: {
          year,
          seasonLabel: bucket.seasonLabel,
          game: bucket.game,
          summary: '',
          members: bucket.members,
        },
        body: '',
        html: '',
      };
    });
}

export function loadInitialMembershipSeasons(): MembershipSeasonDoc[] {
  return buildMembershipSeasonsFromDocs(loadAllMemberFileDocs());
}

export function findMemberProfileBySlug(slug: string): AggregatedMemberProfile | undefined {
  if (!slug) return undefined;
  const normalized = slug.trim().toLowerCase();
  return loadAllMemberProfiles().find((p) => p.slug === normalized);
}

const sponsorModules = import.meta.glob('/content/sponsors/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function loadInitialSponsors(): SponsorSeason[] {
  const raw = sponsorModules['/content/sponsors/sponsors.md'] ?? '';
  const parsed = parseFrontmatterMarkdown<SponsorsFrontmatter>(raw);
  const list = Array.isArray(parsed.data.seasons) ? parsed.data.seasons : [];
  return [...list]
    .map((season) => ({
      ...season,
      sponsors: season.sponsors.map((sp) => ({ ...sp, logo: assetUrl(sp.logo) })),
    }))
    .sort((a, b) => b.year - a.year);
}

export function slugifyCategory(cat: string): string {
  return cat
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

const blogModules = import.meta.glob('/content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function loadAllBlogPosts(): BlogPostDoc[] {
  return Object.entries(blogModules)
    .map(([path, raw]) => {
      const slug = path.split('/').pop()?.replace(/\.md$/, '') ?? path;
      const parsed = parseFrontmatterMarkdown<BlogPostFrontmatter>(raw);
      return {
        slug,
        filePath: path.replace(/^\//, ''),
        raw,
        data: {
          title: parsed.data.title || slug,
          date: parsed.data.date || '2022-01-01',
          author: parsed.data.author || 'Redbird Robotics',
          categories: Array.isArray(parsed.data.categories) ? parsed.data.categories : [],
          robotSlug: parsed.data.robotSlug || '',
          coverImage: assetUrl(parsed.data.coverImage || ''),
          summary: parsed.data.summary || '',
          archiveUrl: parsed.data.archiveUrl || '',
        },
        body: parsed.body,
        html: parsed.html,
      };
    })
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export function findBlogPostBySlug(slug: string): BlogPostDoc | undefined {
  return loadAllBlogPosts().find((p) => p.slug === slug);
}
