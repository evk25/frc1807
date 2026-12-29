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

export interface MemberRecord {
  name: string;
  category: 'mentor' | 'leadership' | 'member';
  role: string;
  subteam: string;
  gradYear?: string;
  since?: string;
  headshot?: string;
  bio?: string;
  links?: MemberLink[];
  projects?: MemberProject[];
  blogEntries?: MemberBlogEntry[];
}

export interface AggregatedMemberProfile {
  slug: string;
  name: string;
  latestCategory: 'mentor' | 'leadership' | 'member';
  latestRole: string;
  latestSubteam: string;
  gradYear?: string;
  since?: string;
  headshot?: string;
  bio?: string;
  links: MemberLink[];
  projects: MemberProject[];
  blogEntries: MemberBlogEntry[];
  seasons: Array<{
    year: number;
    seasonLabel: string;
    game: string;
    category: 'mentor' | 'leadership' | 'member';
    role: string;
    subteam: string;
  }>;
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

// Automatically import yearly membership Markdown files from /content/membership/*.md
const membershipModules = import.meta.glob('/content/membership/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function parseMembershipDoc(
  slug: string,
  filePath: string,
  raw: string
): MembershipSeasonDoc {
  const parsed = parseFrontmatterMarkdown<MembershipSeasonFrontmatter>(raw);
  return {
    slug,
    filePath,
    raw,
    data: {
      year: Number(parsed.data.year) || 2026,
      seasonLabel: parsed.data.seasonLabel || `${parsed.data.year || 2026} Season`,
      game: parsed.data.game || '',
      summary: parsed.data.summary || '',
      members: Array.isArray(parsed.data.members)
        ? parsed.data.members.map((m) => ({ ...m, headshot: assetUrl(m.headshot) }))
        : [],
    },
    body: parsed.body,
    html: parsed.html,
  };
}

export function loadInitialMembershipSeasons(): MembershipSeasonDoc[] {
  return Object.entries(membershipModules)
    .map(([path, raw]) => {
      const slug = path.split('/').pop()?.replace(/\.md$/, '') ?? path;
      return parseMembershipDoc(slug, path.replace(/^\//, ''), raw);
    })
    .sort((a, b) => b.data.year - a.data.year);
}

export function loadAllMemberProfiles(): AggregatedMemberProfile[] {
  const seasons = loadInitialMembershipSeasons();
  const bySlug = new Map<string, AggregatedMemberProfile>();

  for (const season of seasons) {
    for (const member of season.data.members) {
      const slug = slugifyMemberName(member.name);
      if (!slug) continue;

      let profile = bySlug.get(slug);
      if (!profile) {
        profile = {
          slug,
          name: member.name,
          latestCategory: member.category,
          latestRole: member.role,
          latestSubteam: member.subteam,
          gradYear: member.gradYear || undefined,
          since: member.since || undefined,
          headshot: member.headshot || undefined,
          bio: member.bio || undefined,
          links: [],
          projects: [],
          blogEntries: [],
          seasons: [],
        };
        bySlug.set(slug, profile);
      } else {
        if (!profile.gradYear && member.gradYear) profile.gradYear = member.gradYear;
        if (!profile.since && member.since) profile.since = member.since;
        if (!profile.headshot && member.headshot) profile.headshot = member.headshot;
        if (!profile.bio && member.bio) profile.bio = member.bio;
      }

      // Deduplicate links by url
      for (const link of member.links ?? []) {
        if (link.url && !profile.links.some((l) => l.url === link.url)) {
          profile.links.push(link);
        }
      }

      // Deduplicate projects by robotSlug or label
      for (const project of member.projects ?? []) {
        const exists = profile.projects.some((p) =>
          project.robotSlug
            ? p.robotSlug === project.robotSlug
            : p.label === project.label && p.url === project.url
        );
        if (!exists) {
          profile.projects.push(project);
        }
      }

      // Deduplicate blogEntries by title + date
      for (const entry of member.blogEntries ?? []) {
        const exists = profile.blogEntries.some(
          (b) => b.title === entry.title && b.date === entry.date
        );
        if (!exists) {
          profile.blogEntries.push(entry);
        }
      }

      // Record season participation
      const hasSeason = profile.seasons.some(
        (s) => s.year === season.data.year && s.role === member.role && s.subteam === member.subteam
      );
      if (!hasSeason) {
        profile.seasons.push({
          year: season.data.year,
          seasonLabel: season.data.seasonLabel,
          game: season.data.game,
          category: member.category,
          role: member.role,
          subteam: member.subteam,
        });
      }
    }
  }

  for (const profile of bySlug.values()) {
    profile.seasons.sort((a, b) => b.year - a.year);
  }

  return Array.from(bySlug.values());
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
