export interface Accomplishment {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  proof?: {
    label: string;
    href: string;
  };
}

export interface Company {
  name: string;
  period: string;
  summary: string;
  role: string;
  href?: string;
}

export interface Article {
  topic: string;
  title: string;
  summary: string;
  href: string;
}

export interface StackGroup {
  category: string;
  items: string;
}

export const site = {
  name: 'Keith Kikta',
  domain: 'https://kikta.org',
  location: 'Houston, TX',
  title: 'Keith Kikta — Software architect, builder & Tevpro partner',
  description:
    'I’m Keith Kikta, Co-Managing Partner and Head of Engineering at Tevpro. Over 25 years I’ve built infrastructure, open-source tools, financial systems, and modern web and AI software.',
  social: {
    github: 'https://github.com/newbish',
    githubHandle: 'newbish',
    // Update this slug if your LinkedIn vanity URL differs
    linkedin: 'https://www.linkedin.com/in/keith-kikta/',
    tevpro: 'https://tevpro.com/',
    tevproContact: 'https://tevpro.com/contact-us',
  },
  hero: {
    darkEyebrow: 'Houston, TX',
    lightEyebrow: 'Architect, builder & partner',
    darkOpening: 'From bare metal to cloud.',
    darkEnding: 'Now shipping with AI agents.',
    darkLead:
      'I’m Keith Kikta, Co-Managing Partner and Head of Engineering at Tevpro. I design architectures, untangle legacy systems, and lead teams shipping software that lasts.',
    lightLead:
      'I’m Keith Kikta. For 25+ years I’ve run colocation racks, written open-source protocol libraries, architected enterprise finance systems, and led engineering teams.',
  },
  accomplishments: [
    {
      id: 'ai-agents',
      eyebrow: 'AI · Agent Systems',
      title: 'Production AI agent memory & workflows',
      summary:
        'Designed persistent long-term memory workflows (Hermes + Hindsight) and helped engineering teams turn fragile AI-generated prototypes into tested, maintainable production systems.',
      proof: {
        label: 'Read our Hermes + Hindsight write-up',
        href: 'https://tevpro.com/blog/how-we-use-hindsight-with-hermes-agent',
      },
    },
    {
      id: 'modernization',
      eyebrow: 'Enterprise · Modernization',
      title: 'Legacy migrations without the big-bang rewrite',
      summary:
        'Moved critical Windows Server, Microsoft Access, and older backend apps into containerized Debian Linux, Docker, TypeScript, NestJS, and Angular stacks—keeping teams shipping while the floor changes underneath.',
      proof: {
        label: 'Windows to Linux/Docker migration guide',
        href: 'https://tevpro.com/blog/moving-angular-nestjs-from-windows-server-to-linux-docker',
      },
    },
    {
      id: 'epm-finance',
      eyebrow: 'Finance · EPM & Open Source',
      title: 'Enterprise EPM architecture & open-source tooling',
      summary:
        'Two decades designing Oracle Hyperion, Essbase, and OneStream financial systems—plus shipping open-source automation utilities (py-lcm-backup, ps-lcm-backup, epm-outline-compare, JunkieFramework) and helping run the South Texas Hyperion User Group.',
      proof: {
        label: 'Explore open-source EPM tools on GitHub',
        href: 'https://github.com/newbish',
      },
    },
    {
      id: 'koolwired-imap',
      eyebrow: 'Open Source · C# / .NET',
      title: 'Koolwired.IMAP — managed .NET mail protocol library',
      summary:
        'Wrote an open-source, fully managed C# IMAP client library from scratch during the early .NET era to give developers clean MIME parsing and mailbox access—featured by Scott Hanselman in The Weekly Source Code.',
      proof: {
        label: 'Featured in Scott Hanselman’s Weekly Source Code #4',
        href: 'https://www.hanselman.com/blog/the-weekly-source-code-4',
      },
    },
    {
      id: 'colocation-bsd',
      eyebrow: 'Infrastructure · FreeBSD',
      title: 'Data center colocation & BSD-friendly infrastructure',
      summary:
        'Built and operated colocation, dedicated server, and managed network infrastructure across U.S. data centers—earning a listing in the FreeBSD Project’s commercial ISP directory as a BSD-friendly colocation provider.',
    },
    {
      id: 'web-platform',
      eyebrow: 'Web · Commerce & Edge',
      title: 'Headless commerce & standards-first web engineering',
      summary:
        'Architected headless Salesforce Commerce Cloud storefronts, backend API integrations, and fast web applications leaning into modern CSS and edge platforms like Cloudflare.',
      proof: {
        label: 'Modern CSS writing at Tevpro',
        href: 'https://tevpro.com/blog/css-scroll-driven-animations-reading-progress',
      },
    },
  ] satisfies Accomplishment[],
  companies: [
    {
      name: 'Tevpro',
      period: 'Now',
      role: 'Co-Managing Partner & Head of Engineering',
      summary:
        'Custom software engineering, legacy modernization, headless commerce, EPM, and production AI workflows.',
      href: 'https://tevpro.com/',
    },
    {
      name: 'K2 Colocation',
      period: 'Earlier',
      role: 'Colocation & Infrastructure',
      summary:
        'Data center colocation, dedicated servers, and BSD-friendly managed network hosting.',
    },
    {
      name: 'KoolWired Solutions',
      period: '2004–2013',
      role: 'Wireless, IT Consulting & .NET Engineering',
      summary:
        'Houston wireless networks and captive portals, business IT consulting, hosting, disaster recovery, and custom .NET software. Transitioned out in 2012 and officially exited in 2013.',
    },
    {
      name: 'Immix Technology',
      period: '2000–2006',
      role: 'Custom Web Systems & Hosting',
      summary:
        'Built dynamic ASP and ColdFusion web apps, custom e-business sites, and virtual, dedicated, and colocation hosting—from early web design to application servers.',
    },
  ] satisfies Company[],
  stack: [
    { category: 'Languages', items: 'TypeScript / C# / Python / SQL' },
    { category: 'Web & APIs', items: 'NestJS / Angular / React / Modern CSS' },
    { category: 'Infrastructure', items: 'Debian / Cloudflare / Docker / Azure' },
    { category: 'AI & Agents', items: 'Hermes / Hindsight / Agent memory & workflows' },
    { category: 'Enterprise', items: 'OneStream / Hyperion EPM / Headless Commerce' },
  ] satisfies StackGroup[],
  writing: [
    {
      topic: 'AI · Agent Memory',
      title: 'AI Agent Memory: Our Hermes + Hindsight Approach',
      summary:
        'How we give coding and business agents durable long-term context, test what they remember, and wire them cleanly into real systems.',
      href: 'https://tevpro.com/blog/how-we-use-hindsight-with-hermes-agent',
    },
    {
      topic: 'Modernization · Docker',
      title: 'Legacy Application Migration to Docker on Linux',
      summary:
        'Moving an Angular and NestJS production stack off Windows Server onto containerized Linux—architecture, cost, and rollout steps.',
      href: 'https://tevpro.com/blog/moving-angular-nestjs-from-windows-server-to-linux-docker',
    },
    {
      topic: 'Frontend · CSS',
      title: 'Scroll-Driven Animations With CSS',
      summary:
        'Building a native CSS scroll-driven reading progress bar with clean reduced-motion handling and lightweight fallbacks.',
      href: 'https://tevpro.com/blog/css-scroll-driven-animations-reading-progress',
    },
    {
      topic: 'Frontend · Web Platform',
      title: 'Customizable Native Selects With CSS',
      summary:
        'Styling real HTML select elements with appearance: base-select while preserving native form behavior and graceful fallbacks.',
      href: 'https://tevpro.com/blog/customizable-native-select-css',
    },
  ] satisfies Article[],
};
