import { createPostFeed } from "../lib/post-feed";
import { getPublishedPosts } from "../lib/published-posts";

export async function GET(): Promise<Response> {
	const posts = await getPublishedPosts();

	return createPostFeed(
		posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()),
	);
}
