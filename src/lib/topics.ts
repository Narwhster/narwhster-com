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
