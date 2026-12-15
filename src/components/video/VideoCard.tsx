import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getVideoBadgeLabel, type VideoItem } from "@/lib/video";
import { VideoEmbed } from "./VideoEmbed";

interface VideoCardProps {
  video: VideoItem;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <Card className="flex h-full flex-col rounded-md shadow-soft">
      <CardHeader className="space-y-3">
        <span className="w-fit rounded bg-accent px-2 py-1 font-mono text-xs text-accent-foreground">
          {getVideoBadgeLabel(video)}
        </span>
        <CardTitle className="font-display text-xl font-semibold leading-snug">
          {video.title}
        </CardTitle>
        <p className="font-mono text-xs text-muted-foreground">
          {video.creator}
          {video.duration ? ` · ${video.duration}` : ""}
        </p>
        <CardDescription className="leading-relaxed">{video.description}</CardDescription>
      </CardHeader>

      <CardContent className="mt-auto space-y-4">
        <VideoEmbed title={video.title} watchUrl={video.watchUrl} embedUrl={video.embedUrl} />
        <Button asChild variant="outline" className="min-h-11 w-full">
          <a href={video.watchUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Tonton di YouTube
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
