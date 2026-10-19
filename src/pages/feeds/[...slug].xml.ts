import type { CollectionEntry } from "astro:content";
import type { GetStaticPaths } from "astro";
import { createPostFeed } from "../../lib/post-feed";
import { getPublishedPosts } from "../../lib/published-posts";

// A separate feed lets an importer pull one article without publishing the archive.
export const getStaticPaths = (async () => {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({
		params: { slug: post.id },
		props: { post },
	}));
}) satisfies GetStaticPaths;

export async function GET({
	props,
}: {
	props: { post: CollectionEntry<"blog"> };
}): Promise<Response> {
	return createPostFeed([props.post]);
}
