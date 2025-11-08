"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

// List of example scraper-friendly websites
const EXAMPLE_URLS = [
  "https://en.wikipedia.org/wiki/Web_scraping",
  "https://news.ycombinator.com",
  "https://nodejs.org/en/docs",
  "https://www.gutenberg.org/",
  "https://httpbin.org/html",
];

// Helper function to validate and normalize URLs
const normalizeUrl = (url: string): string => {
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
};

// Single URL validation schema
const singleUrlSchema = z
  .object({
    url: z
      .string()
      .min(1, "URL cannot be empty")
      .refine(
        (url) => {
          try {
            const normalized = normalizeUrl(url);
            new URL(normalized);
            return true;
          } catch {
            return false;
          }
        },
        {
          message: "Invalid URL format",
        }
      ),
  })
  .transform((data) => ({
    url: normalizeUrl(data.url),
  }));

// Bulk URLs validation schema
const bulkUrlsSchema = z.object({
  urls: z
    .string()
    .min(1, "At least one URL is required")
    .superRefine((urlsStr, ctx) => {
      // Split by newlines and filter empty lines
      const urlLines = urlsStr
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      if (urlLines.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "At least one URL is required",
        });
        return;
      }

      if (urlLines.length > 50) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Maximum 50 URLs allowed per bulk crawl",
        });
        return;
      }

      // Validate each URL
      for (const url of urlLines) {
        try {
          const normalized = normalizeUrl(url);
          new URL(normalized);
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Invalid URL format: ${url}`,
          });
        }
      }
    }),
});

type SingleUrlFormValues = z.infer<typeof singleUrlSchema>;

interface UrlFormProps {
  onSubmit: (formData: FormData) => Promise<void>;
  isSubmitting: boolean;
}

export function UrlForm({ onSubmit, isSubmitting }: UrlFormProps) {
  const [isBulkMode, setIsBulkMode] = useState(false);

  const singleForm = useForm<SingleUrlFormValues>({
    resolver: zodResolver(singleUrlSchema),
    defaultValues: {
      url: "",
    },
  });

  const bulkForm = useForm<{ urls: string }>({
    resolver: zodResolver(bulkUrlsSchema),
    defaultValues: {
      urls: "",
    },
  });

  const handleSingleSubmit = async (values: SingleUrlFormValues) => {
    const formData = new FormData();
    formData.append("url", values.url);
    formData.append("mode", "single");

    try {
      await onSubmit(formData);
      singleForm.reset();
    } catch (error) {
      toast.error("Error", {
        description:
          error instanceof Error ? error.message : "Failed to process URL",
      });
    }
  };

  const handleBulkSubmit = async (values: { urls: string }) => {
    // Parse and normalize URLs
    const urlLines = values.urls
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map(normalizeUrl);

    const formData = new FormData();
    formData.append("urls", JSON.stringify(urlLines));
    formData.append("mode", "bulk");

    try {
      await onSubmit(formData);
      bulkForm.reset();
    } catch (error) {
      toast.error("Error", {
        description:
          error instanceof Error ? error.message : "Failed to process URLs",
      });
    }
  };

  const handleExampleClick = (exampleUrl: string) => {
    if (isBulkMode) {
      const currentUrls = bulkForm.getValues("urls");
      const newUrls = currentUrls
        ? `${currentUrls}\n${exampleUrl}`
        : exampleUrl;
      bulkForm.setValue("urls", newUrls, { shouldValidate: true });
    } else {
      singleForm.setValue("url", exampleUrl, { shouldValidate: true });
    }
  };

  return (
    <div className="w-full space-y-4">
      {/* Mode Toggle */}
      <div className="flex gap-2">
        <Button
          className="h-8 text-xs"
          onClick={() => setIsBulkMode(false)}
          size="sm"
          type="button"
          variant={!isBulkMode ? "default" : "outline"}
        >
          Single URL
        </Button>
        <Button
          className="h-8 text-xs"
          onClick={() => setIsBulkMode(true)}
          size="sm"
          type="button"
          variant={isBulkMode ? "default" : "outline"}
        >
          Bulk Crawl
        </Button>
      </div>

      {/* Single URL Form */}
      {!isBulkMode && (
        <Form {...singleForm}>
          <form
            className="w-full"
            onSubmit={singleForm.handleSubmit(handleSingleSubmit)}
          >
            <FormField
              control={singleForm.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <div className="flex gap-2">
                    <FormControl>
                      <Input
                        className="flex-1"
                        placeholder="Enter URL to scrape"
                        {...field}
                      />
                    </FormControl>
                    <Button
                      className="whitespace-nowrap"
                      disabled={
                        isSubmitting || !singleForm.formState.isValid
                      }
                      size="sm"
                      type="submit"
                    >
                      {isSubmitting ? "Scraping..." : "Scrape"}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      )}

      {/* Bulk URLs Form */}
      {isBulkMode && (
        <Form {...bulkForm}>
          <form
            className="w-full"
            onSubmit={bulkForm.handleSubmit(handleBulkSubmit)}
          >
            <FormField
              control={bulkForm.control}
              name="urls"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      className="min-h-[120px] font-mono text-sm"
                      placeholder="Enter URLs, one per line&#10;Example:&#10;https://example.com&#10;https://another-site.com"
                      {...field}
                    />
                  </FormControl>
                  <div className="flex items-center justify-between">
                    <FormMessage />
                    <span className="text-xs text-muted-foreground">
                      {field.value
                        ? field.value
                            .split("\n")
                            .filter((l: string) => l.trim()).length
                        : 0}{" "}
                      URLs
                    </span>
                  </div>
                </FormItem>
              )}
            />
            <div className="mt-2 flex justify-end">
              <Button
                disabled={isSubmitting || !bulkForm.formState.isValid}
                size="sm"
                type="submit"
              >
                {isSubmitting ? "Crawling..." : "Start Bulk Crawl"}
              </Button>
            </div>
          </form>
        </Form>
      )}

      {/* Example URLs */}
      <div className="flex flex-wrap gap-1.5">
        {EXAMPLE_URLS.map((exampleUrl, index) => (
          <Button
            className="h-auto px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            key={index}
            onClick={() => handleExampleClick(exampleUrl)}
            size="sm"
            type="button"
            variant="ghost"
          >
            {new URL(exampleUrl).hostname.replace("www.", "")}
          </Button>
        ))}
      </div>
    </div>
  );
}
