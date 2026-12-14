import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isSafeHttpsUrl } from "@/lib/video";

interface VideoEmbedProps {
  title: string;
  creator: string;
  watchUrl: string;
  embedUrl?: string | undefined;
}

export function VideoEmbed({ title, creator, watchUrl, embedUrl }: VideoEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const hasValidEmbed = embedUrl !== undefined && isSafeHttpsUrl(embedUrl);

  return (
    <div className="aspect-video w-full overflow-hidden rounded-md border bg-secondary">
      {hasValidEmbed && isLoaded ? (
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {creator}
          </p>
          {hasValidEmbed ? (
            <>
              <Button
                type="button"
                onClick={() => setIsLoaded(true)}
                aria-label={`Putar video ${title}`}
                className="min-h-11 gap-2"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Putar Video
              </Button>
              <p className="text-xs text-muted-foreground">
                Pemutar akan dimuat setelah tombol diklik.
              </p>
            </>
          ) : (
            <Button asChild variant="outline" className="min-h-11 gap-2">
              <a href={watchUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Buka di sumber asli
              </a>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
