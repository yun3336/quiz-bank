import { HomePage } from "@/components/HomePage";
import { filterHomeVendors, type HomeQuery } from "@/lib/homeSearch";
import { SITE_HOME_URL } from "@/lib/site";
import { getTrivia, parseTriviaGuess, pickTrivia } from "@/lib/trivia";
import { tryParseVendor } from "@/lib/vendor";

export const dynamic = "force-dynamic";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "題庫刷題",
  url: SITE_HOME_URL,
  description: "計算機、語言、數學、自然科學與職場證照刷題",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<HomeQuery & { tid?: string; guess?: string; v?: string; skip?: string }>;
}) {
  const params = await searchParams;
  const homeQuery: HomeQuery = {
    tid: params.tid,
    guess: params.guess,
    v: params.v,
    skip: params.skip,
    search: params.search,
    q: params.q,
  };
  const filter = tryParseVendor(params.v) ?? "all";
  const poolVendor = filter === "all" ? undefined : filter;
  const guess = parseTriviaGuess(params.guess);
  const fromId = getTrivia(params.tid);
  const trivia = guess !== null && fromId ? fromId : pickTrivia(poolVendor, params.skip);
  const searchQuery = params.q?.trim() ?? "";

  return (
    <>
      {/*
        Next.js Metadata API strips the homepage trailing slash (pathname "/" → origin).
        A native <link> is hoisted into <head> and preserves the GSC inspection URL.
      */}
      <link rel="canonical" href={SITE_HOME_URL} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <HomePage
        trivia={trivia}
        guess={guess !== null && fromId ? guess : null}
        filter={filter}
        homeQuery={homeQuery}
        searchQuery={searchQuery}
        vendors={filterHomeVendors(searchQuery)}
      />
    </>
  );
}
