import { expect, it } from "vitest";
import { articleText } from "../lib/articleText";
import { POSTS } from "./posts";
import { storyQuotes } from "./storyQuotes";

const normalize = (text: string) => text.replace(/\s+/g, " ").replace(/\s+([.,!?])/g, "$1");

it.each(Object.entries(storyQuotes))("quotes the published text of %s", (slug, quote) => {
  expect(normalize(articleText(POSTS[slug].content))).toContain(normalize(quote));
});
