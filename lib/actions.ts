"use server";

import { z } from "zod";
import { type ScrapedData, scrapeUrl } from "./scraper";

// URL validation schema
const urlSchema = z
  .string()
  .min(1, "URL cannot be empty")
  .transform((str) => {
    // Add protocol if missing
    if (!(str.startsWith("http://") || str.startsWith("https://"))) {
      return `https://${str}`;
    }
    return str;
  })
  .refine((url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }, "Invalid URL format");

export interface BulkScrapeResult {
  url: string;
  success: boolean;
  data?: ScrapedData;
  error?: string;
}

export async function scrapeWebsite(
  formData: FormData
): Promise<
  | { success: boolean; data?: ScrapedData; error?: string; mode: "single" }
  | {
      success: boolean;
      results?: BulkScrapeResult[];
      error?: string;
      mode: "bulk";
    }
> {
  const mode = formData.get("mode") as string;

  // Handle bulk mode
  if (mode === "bulk") {
    try {
      const urlsInput = formData.get("urls") as string;
      const urls: string[] = JSON.parse(urlsInput);

      if (!Array.isArray(urls) || urls.length === 0) {
        return {
          success: false,
          error: "Invalid URLs format",
          mode: "bulk",
        };
      }

      // Validate all URLs
      const validatedUrls = urls.map((url) => {
        try {
          return urlSchema.parse(url);
        } catch {
          throw new Error(`Invalid URL: ${url}`);
        }
      });

      // Scrape all URLs with concurrency limit
      const results: BulkScrapeResult[] = [];
      const concurrencyLimit = 3; // Process 3 URLs at a time

      for (let i = 0; i < validatedUrls.length; i += concurrencyLimit) {
        const batch = validatedUrls.slice(i, i + concurrencyLimit);
        const batchResults = await Promise.allSettled(
          batch.map(async (url) => {
            try {
              const data = await scrapeUrl(url);
              return { url, success: true, data } as BulkScrapeResult;
            } catch (error) {
              return {
                url,
                success: false,
                error:
                  error instanceof Error
                    ? error.message
                    : "Unknown error occurred",
              } as BulkScrapeResult;
            }
          })
        );

        results.push(
          ...batchResults.map((result) => {
            if (result.status === "fulfilled") {
              return result.value;
            }
            return {
              url: "",
              success: false,
              error: "Failed to process URL",
            } as BulkScrapeResult;
          })
        );
      }

      return {
        success: true,
        results,
        mode: "bulk",
      };
    } catch (error) {
      console.error("Error bulk scraping websites:", error);

      return {
        success: false,
        error:
          error instanceof Error ? error.message : "An unexpected error occurred",
        mode: "bulk",
      };
    }
  }

  // Handle single mode (existing logic)
  try {
    // Get the URL from form data
    const urlInput = formData.get("url") as string;

    // Validate the URL
    const validatedUrl = urlSchema.parse(urlInput);

    // Scrape the website
    const scrapedData = await scrapeUrl(validatedUrl);

    return {
      success: true,
      data: scrapedData,
      mode: "single",
    };
  } catch (error) {
    console.error("Error scraping website:", error);

    // Return appropriate error message
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error:
          "Invalid URL format. Please include the full URL (e.g., https://example.com)",
        mode: "single",
      };
    }

    return {
      success: false,
      error:
        error instanceof Error ? error.message : "An unexpected error occurred",
      mode: "single",
    };
  }
}
