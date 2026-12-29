// The page is built with the bio already in it. This picks up any edits made to
// the gist since the last build. If the gist can't be reached, the page stays as built.
import { loadProfile, splitHeading, type Profile } from "./profile";

const find = <T extends HTMLElement>(name: string) =>
  document.querySelector<T>(`[data-profile="${name}"]`)!;

function setText(name: string, text: string) {
  const element = find(name);
  if (element.textContent !== text) element.textContent = text;
}

function render(profile: Profile) {
  const [before, highlighted] = splitHeading(profile);
  setText("firstName", profile.firstName);
  setText("headingStart", before);
  setText("headingEnd", highlighted);

  const paragraphs = profile.description.map((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
  });
  find("description").replaceChildren(...paragraphs);

  const links = profile.contacts.map(({ accountType, url, description }) => {
    const template = document.querySelector<HTMLTemplateElement>(
      `template[data-link="${CSS.escape(accountType)}"], template[data-link=""]`,
    )!;
    const item = template.content.firstElementChild!.cloneNode(true) as HTMLElement;
    const link = item.querySelector("a")!;
    link.href = url;
    link.textContent = description;
    return item;
  });
  find("contacts").replaceChildren(...links);

  const picture = find<HTMLImageElement>("picture");
  if (picture.src !== profile.profilePictureUrl) picture.src = profile.profilePictureUrl;
  picture.alt = `Profile picture of ${profile.firstName} ${profile.lastName}`;
}

loadProfile()
  .then(render)
  .then(() => (document.title = 'REFRESH OK'))
  .catch((error) => (document.title = 'REFRESH FAILED ' + error));
