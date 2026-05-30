import type { CollectionEntry } from "astro:content";

export function topicSlug(topic: string) {
  return topic
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function topicHref(topic: string, id?: string) {
  const href = `/topics/${topicSlug(topic)}/`;
  return id ? `${href}#${id}` : href;
}

export function topicFromId(id: string) {
  const [topic] = id.split("/");
  return id.includes("/") ? topic : undefined;
}

export function requireTopic(entry: CollectionEntry<"notes">) {
  const topic = topicFromId(entry.id);

  if (!topic) {
    throw new Error(
      `The ${entry.data.type} entry "${entry.id}" must be inside a topic directory under src/content/notes/.`,
    );
  }

  return topic;
}
