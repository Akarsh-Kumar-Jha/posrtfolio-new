import { profile, siteUrl } from "@/lib/site-profile";

export const dynamic = "force-static";

export function GET() {
  const links = Object.entries(profile.profiles)
    .map(([name, url]) => `- [${name}](${url})`)
    .join("\n");

  return new Response(
    `# ${profile.name}

> ${profile.description}

## Portfolio

- [Official profile](${siteUrl}/)
- [Projects](${siteUrl}/projects)
- [Technical articles](${siteUrl}/blogs)
- [Contact](${siteUrl}/contact)
- [Portrait of Akarsh Jha](${profile.image})

## Public profiles

${links}
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
