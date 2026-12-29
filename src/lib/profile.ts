// The bio, links and photo live in a public GitHub Gist, so they can change
// without touching this repository. To reuse this site, point GIST_URL at your
// own gist, or set PUBLIC_GIST_URL when building.
const GIST_URL =
  import.meta.env.PUBLIC_GIST_URL ||
  "https://gist.githubusercontent.com/codeabiswas/ac0204d535a5b7b515c7ddfd8be5671e/raw";

export interface Contact {
  accountType: string;
  url: string;
  description: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  heading: string;
  keyword: string;
  description: string[];
  profilePictureUrl: string;
  contacts: Contact[];
}

async function loadFile(name: string) {
  const response = await fetch(`${GIST_URL}/${name}`, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Could not load ${name} from the gist: HTTP ${response.status}`);
  }
  return response.json();
}

export async function loadProfile(): Promise<Profile> {
  const [about, contact] = await Promise.all([
    loadFile("about.json"),
    loadFile("contact.json"),
  ]);
  return { ...about, contacts: contact.contacts };
}

// The heading changes color from the keyword onwards
export function splitHeading({ heading, keyword }: Profile): [string, string] {
  const index = keyword ? heading.indexOf(keyword) : -1;
  return index < 0 ? [heading, ""] : [heading.slice(0, index), heading.slice(index)];
}
