"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ScrapedDataDisplay } from "@/components/scraped-data-display";
import type { BulkScrapeResult } from "@/lib/actions";

interface BulkResultsDisplayProps {
  results: BulkScrapeResult[];
}

export function BulkResultsDisplay({ results }: BulkResultsDisplayProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const successCount = results.filter((r) => r.success).length;
  const failureCount = results.length - successCount;

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {/* Summary */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Bulk Crawl Results</CardTitle>
            <div className="flex gap-2">
              <Badge className="gap-1" variant="default">
                <CheckCircle2 className="h-3 w-3" />
                {successCount} succeeded
              </Badge>
              {failureCount > 0 && (
                <Badge className="gap-1" variant="destructive">
                  <XCircle className="h-3 w-3" />
                  {failureCount} failed
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Results List */}
      <div className="space-y-3">
        {results.map((result, index) => (
          <Card key={index} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {result.success ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-destructive" />
                    )}
                    <CardTitle className="text-sm font-medium truncate">
                      {result.url}
                    </CardTitle>
                  </div>
                  {!result.success && result.error && (
                    <Alert className="mt-2" variant="destructive">
                      <AlertDescription className="text-xs">
                        {result.error}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
                {result.success && result.data && (
                  <Button
                    className="h-7 w-7 shrink-0 p-0"
                    onClick={() => toggleExpand(index)}
                    size="sm"
                    variant="ghost"
                  >
                    {expandedIndex === index ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </div>
            </CardHeader>

            {result.success && result.data && expandedIndex === index && (
              <CardContent className="pt-0">
                <ScrapedDataDisplay data={result.data} url={result.url} />
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

