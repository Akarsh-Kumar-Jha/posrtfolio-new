import React from "react";

const randomQuoteUrl =
  "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/quotes/quote/random";

const fallbackQuotes = [
  { content: "Well done is better than well said.", author: "Benjamin Franklin" },
  { content: "Lost time is never found again.", author: "Benjamin Franklin" },
];

async function getQuote() {
  try {
    const response = await fetch(randomQuoteUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });

    if (response.ok) {
      const { data } = await response.json();
      if (typeof data?.content === "string" && data.content.trim()) {
        return {
          content: data.content.trim(),
          author:
            (typeof data.author === "string" && data.author.trim()) || "Unknown",
        };
      }
    }
  } catch {
    // Keep the quote section available when FreeAPI is unreachable.
  }

  return fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
}

async function RandomQuote() {
  const quote = await getQuote();

  return (
    <div className="w-full flex justify-center px-4">
      <div
        className="max-w-3xl w-full p-4 wide-desktop:p-7 flex flex-col gap-3 wide-desktop:gap-4
                   bg-card border-2 border-border rounded-2xl"
      >
        <p className="text-sm md:text-lg wide-desktop:text-[1.375rem] italic text-foreground leading-relaxed">
          “{quote.content}”
        </p>

        <div className="flex flex-col items-end gap-1">
          <span className="text-sm md:text-base wide-desktop:text-lg text-foreground/70">
            — {quote.author}
          </span>
          <span className="text-xs italic text-foreground/40">
            (sorry for jyada gyaan 😅)
          </span>
        </div>
      </div>
    </div>
  );
}

export default RandomQuote;
