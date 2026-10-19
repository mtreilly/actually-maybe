import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
	existsSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { XMLParser, XMLValidator } from "fast-xml-parser";
import { SITE_ORIGIN } from "../src/data/identity";

const slug = "quality-draft-probe";
const privateTopic = "quality-private-topic";
const fixture = resolve(`src/content/blog/${slug}.md`);
const feedSlug = "quality-feed-probe";
const feedFixture = resolve(`src/content/blog/${feedSlug}.mdx`);
assert(
	!existsSync(fixture) && !existsSync(feedFixture),
	"Publication probe must not overwrite an authored post",
);

function build(): void {
	execFileSync(resolve("node_modules/.bin/astro"), ["build", "--silent"], {
		stdio: "inherit",
	});
}

function assertPrivate(directory: string): void {
	for (const entry of readdirSync(directory, { withFileTypes: true })) {
		const path = join(directory, entry.name);
		assert(
			!path.includes(slug) && !path.includes(privateTopic),
			`Private route: ${path}`,
		);
		if (entry.isDirectory()) assertPrivate(path);
		else if (/\.(html|md|xml|json|txt|llm)$/.test(path)) {
			const content = readFileSync(path, "utf8");
			assert(!content.includes(slug), `Draft leaked into ${path}`);
			assert(
				!content.includes(privateTopic),
				`Private topic leaked into ${path}`,
			);
		}
	}
}

type FeedItem = {
	title: string;
	link: string;
	guid: string;
	"content:encoded": string;
};

function readFeed(path: string): FeedItem[] {
	const xml = readFileSync(path, "utf8");
	assert.equal(XMLValidator.validate(xml), true, `${path}: invalid XML`);
	const feed = new XMLParser({
		isArray: (name: string) => name === "item",
	}).parse(xml) as { rss: { channel: { item: FeedItem[] } } };
	return feed.rss.channel.item;
}

function assertFullContentFeeds(): void {
	const archive = readFeed("dist/rss.xml");
	for (const item of archive) {
		const postId = new URL(item.link).pathname
			.replace(/^\/blog\//, "")
			.replace(/\/$/, "");
		const single = readFeed(`dist/feeds/${postId}.xml`);
		assert.deepEqual(
			single,
			[item],
			`${postId}: single-post feed must match archive`,
		);
		assert(
			item["content:encoded"].includes("<p>"),
			`${postId}: missing article body`,
		);
		assert(
			!/\b(?:href|src)="(?!https?:|mailto:)/.test(item["content:encoded"]),
			`${postId}: relative URL`,
		);
	}
	const probe = archive.find((item) =>
		item.link.endsWith(`/blog/${feedSlug}/`),
	);
	assert(probe, "Published MDX article missing from feed");
	assert.equal(probe.guid, `${SITE_ORIGIN}/blog/${feedSlug}/`);
	const html = probe["content:encoded"];
	assert(html.includes("<h2") && html.includes("Feed heading"));
	assert(html.includes("<strong>MDX expression 4</strong>"));
	assert(html.includes("<ul>") && html.includes("<li>List item</li>"));
	assert(html.includes("<pre") && html.includes("<code>"));
	assert(html.includes('href="https://actuallymaybe.com/about/"'));
	assert(html.includes("<img "), "Article image must survive feed rendering");
	assert(html.includes('alt="Feed image"'));
	assert(html.includes('id="user-content-fn-source"'));
	assert(html.includes("Final paragraph &amp; complete content."));
	assert(
		!/<(?:script|style)\b/.test(html),
		"Feed must contain portable article HTML",
	);
}

try {
	writeFileSync(
		feedFixture,
		`---
title: "Feed quality probe"
description: "A summary must not replace the complete article."
pubDate: 2026-09-26
topics: ["ai"]
type: "note"
---
## Feed heading

<strong>MDX expression {2 + 2}</strong>

- List item

\`\`\`typescript
const answer = 42;
\`\`\`

[About](/about/)

![Feed image](./images/mountain-to-climb/convergence-explorer.png)

A source.[^source]

[^source]: Footnote content.

Final paragraph & complete content.
`,
	);
	writeFileSync(
		fixture,
		`---
title: "Private quality draft"
description: "Private quality draft content."
pubDate: 2026-09-26
topics: ["${privateTopic}", "ai"]
type: "note"
draft: true
---
${slug}: this draft must stay private.
`,
	);
	build();
	assertPrivate("dist");
	assertFullContentFeeds();
	const manifest = readFileSync("src/generated/route-manifest.json", "utf8");
	assert(!manifest.includes(slug) && !manifest.includes(privateTopic));
	const suggestions = readFileSync("docs/graph-suggestions.json", "utf8");
	assert(!suggestions.includes(slug));
	assert(!existsSync(`dist/blog/${slug}.md`));
	assert(!existsSync(`dist/blog/${slug}/index.html`));
	rmSync(".astro", { recursive: true, force: true });
	build();
	assertPrivate("dist");
	assertFullContentFeeds();
	assert(
		!readFileSync("src/generated/route-manifest.json", "utf8").includes(slug),
	);
	assert(!readFileSync("docs/graph-suggestions.json", "utf8").includes(slug));
	console.log(
		"Draft excluded from cold/warm public outputs and derived discovery data.",
	);
} finally {
	rmSync(fixture, { force: true });
	rmSync(feedFixture, { force: true });
	build();
}
