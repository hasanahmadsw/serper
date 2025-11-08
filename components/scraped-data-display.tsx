"use client";

import { ClipboardCopy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ScrapedData } from "@/lib/scraper";

interface ScrapedDataDisplayProps {
  data: ScrapedData;
  url: string;
}

export function ScrapedDataDisplay({ data, url }: ScrapedDataDisplayProps) {
  return (
    <Card className="w-full border shadow-sm">
      <CardHeader className="space-y-3 pb-4">
        <div className="space-y-2">
          <CardTitle className="text-lg font-semibold leading-tight">
            {data.title || "Untitled"}
          </CardTitle>
          <a
            className="group flex items-center gap-1.5 text-sm text-primary transition-colors hover:text-primary/80"
            href={url}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="truncate">{url}</span>
            <svg
              className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6L10 14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
        {data.metaDescription && (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {data.metaDescription}
          </p>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Content Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">Content</h3>
            <Badge
              className="h-5 rounded-full px-2 text-xs font-medium"
              variant="secondary"
            >
              {data.content.length.toLocaleString()} chars
            </Badge>
          </div>
          <ScrollArea className="h-32 w-full rounded-lg border bg-muted/30 p-4">
            <p className="text-sm leading-relaxed text-foreground/90">
              {data.content.length > 0 ? (
                data.content
              ) : (
                <span className="text-muted-foreground italic">
                  No content extracted
                </span>
              )}
            </p>
          </ScrollArea>
        </div>

        {/* Links and Images Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Links */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-foreground">Links</h3>
              <Badge
                className="h-5 rounded-full px-2 text-xs font-medium"
                variant="secondary"
              >
                {data.links.length}
              </Badge>
            </div>
            <ScrollArea className="h-32 w-full rounded-lg border bg-muted/30 p-3">
              {data.links.length > 0 ? (
                <div className="space-y-2">
                  {data.links.map((link, index) => (
                    <a
                      className="group block truncate text-sm text-primary transition-colors hover:text-primary/80"
                      href={link}
                      key={`link-${index}`}
                      rel="noopener noreferrer"
                      target="_blank"
                      title={link}
                    >
                      <span className="truncate">{link}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  No links found
                </div>
              )}
            </ScrollArea>
          </div>

          {/* Images */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-foreground">Images</h3>
              <Badge
                className="h-5 rounded-full px-2 text-xs font-medium"
                variant="secondary"
              >
                {data.images.length}
              </Badge>
            </div>
            <ScrollArea className="h-32 w-full rounded-lg border bg-muted/30 p-3">
              {data.images.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {data.images.map((image, index) => (
                    <a
                      className="group relative block aspect-square overflow-hidden rounded-md border bg-muted transition-all hover:border-primary/50 hover:shadow-md"
                      href={image}
                      key={`image-${index}`}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <img
                        alt={`Image ${index + 1}`}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.src =
                            'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect fill="%23f0f0f0" width="100" height="100"/><text fill="%23999" font-family="sans-serif" font-size="12" text-anchor="middle" x="50" y="55">error</text></svg>';
                        }}
                        src={image}
                      />
                    </a>
                  ))}
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  No images found
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-end border-t pt-4">
        <Button
          className="gap-2"
          onClick={() =>
            navigator.clipboard.writeText(JSON.stringify(data, null, 2))
          }
          size="sm"
          variant="outline"
        >
          <ClipboardCopy className="h-4 w-4" />
          Copy JSON
        </Button>
      </CardFooter>
    </Card>
  );
}
