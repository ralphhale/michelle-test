export type SocialLink = {
  platform: "linkedin" | "twitter" | "email";
  url: string;
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  pullQuote: string;
  bio: string;
  socialLinks: SocialLink[];
};

/**
 * Placeholder team data — six members, black & white photography per
 * brand direction. All entries are structural placeholders; replace
 * photo paths, names, roles, and copy via Sanity once real headshots
 * and bios are ready.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "team-member-1",
    name: "Placeholder Name",
    role: "Role / Title",
    photo: "/team/placeholder-1.jpg",
    pullQuote: "Placeholder pull-quote — replace via Sanity.",
    bio: "Placeholder bio copy — replace via Sanity once content is ready.",
    socialLinks: [{ platform: "linkedin", url: "#" }],
  },
  {
    slug: "team-member-2",
    name: "Placeholder Name",
    role: "Role / Title",
    photo: "/team/placeholder-2.jpg",
    pullQuote: "Placeholder pull-quote — replace via Sanity.",
    bio: "Placeholder bio copy — replace via Sanity once content is ready.",
    socialLinks: [{ platform: "linkedin", url: "#" }],
  },
  {
    slug: "team-member-3",
    name: "Placeholder Name",
    role: "Role / Title",
    photo: "/team/placeholder-3.jpg",
    pullQuote: "Placeholder pull-quote — replace via Sanity.",
    bio: "Placeholder bio copy — replace via Sanity once content is ready.",
    socialLinks: [{ platform: "linkedin", url: "#" }],
  },
  {
    slug: "team-member-4",
    name: "Placeholder Name",
    role: "Role / Title",
    photo: "/team/placeholder-4.jpg",
    pullQuote: "Placeholder pull-quote — replace via Sanity.",
    bio: "Placeholder bio copy — replace via Sanity once content is ready.",
    socialLinks: [{ platform: "linkedin", url: "#" }],
  },
  {
    slug: "team-member-5",
    name: "Placeholder Name",
    role: "Role / Title",
    photo: "/team/placeholder-5.jpg",
    pullQuote: "Placeholder pull-quote — replace via Sanity.",
    bio: "Placeholder bio copy — replace via Sanity once content is ready.",
    socialLinks: [{ platform: "linkedin", url: "#" }],
  },
  {
    slug: "team-member-6",
    name: "Placeholder Name",
    role: "Role / Title",
    photo: "/team/placeholder-6.jpg",
    pullQuote: "Placeholder pull-quote — replace via Sanity.",
    bio: "Placeholder bio copy — replace via Sanity once content is ready.",
    socialLinks: [{ platform: "linkedin", url: "#" }],
  },
];
