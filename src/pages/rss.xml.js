import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import { SITE_DESCRIPTION, SITE_TITLE } from "../consts";
import { requireTopic, topicHref } from "../lib/topics";

export async function GET(context) {
  const posts = await getCollection("notes");
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      ...post.data,
      description:
        post.data.type === "post" ? post.data.description : post.data.title,
      link:
        post.data.type === "post"
          ? `/notes/${post.id}/`
          : topicHref(requireTopic(post), post.id),
    })),
  });
}
