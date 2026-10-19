import { type CollectionEntry, render } from "astro:content";
import mdxRenderer from "@astrojs/mdx/server.js";
import rss, { type RSSFeedItem } from "@astrojs/rss";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import sanitizeHtml from "sanitize-html";
import { SITE_DESCRIPTION, SITE_TITLE } from "../consts";
import { SITE_ORIGIN } from "../data/identity";

/** Render the same article components as the blog, without its navigation or scripts. */
export async function createPostFeed(
	posts: CollectionEntry<"blog">[],
): Promise<Response> {
	const container = await AstroContainer.create();
	container.addServerRenderer({ renderer: mdxRenderer });
	const items: RSSFeedItem[] = [];
	for (const post of posts) {
		const link = new URL(`/blog/${post.id}/`, SITE_ORIGIN).href;
		const { Content } = await render(post);
		const html = await container.renderToString(Content);
		const content = sanitizeHtml(html, {
			allowedTags: [...sanitizeHtml.defaults.allowedTags, "img"],
			allowedAttributes: {
				...sanitizeHtml.defaults.allowedAttributes,
				"*": ["id"],
				img: ["src", "alt", "title", "width", "height"],
			},
			transformTags: {
				"*": (tagName, attribs) => {
					for (const attribute of ["href", "src"]) {
						if (attribs[attribute]) {
							attribs[attribute] = new URL(attribs[attribute], link).href;
						}
					}
					return { tagName, attribs };
				},
			},
		});
		items.push({
			title: post.data.title,
			pubDate: post.data.pubDate,
			description: post.data.description,
			categories: post.data.topics,
			link,
			content,
		});
	}
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: SITE_ORIGIN,
		items,
	});
}
