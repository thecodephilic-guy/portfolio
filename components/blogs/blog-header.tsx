import { Icons } from "@/components/common/icons";
import { formatDate } from "@/lib/utils";

interface BlogHeaderProps {
  title: string;
  author: string;
  date: string;
  readingTime: number;
}

export default function BlogHeader({
  title,
  author,
  date,
  readingTime,
}: BlogHeaderProps) {
  return (
    <header className="mb-8 border-b pb-6">
      <h1 className="mb-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
        {title}
      </h1>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground sm:text-sm">
        {author ? (
          <span className="inline-flex items-center gap-1.5">
            <Icons.pen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{author}</span>
          </span>
        ) : null}
        {author ? <span aria-hidden="true">·</span> : null}
        <time dateTime={date}>{formatDate(date)}</time>
        <span aria-hidden="true">·</span>
        <span>{readingTime} min read</span>
      </div>
    </header>
  );
}
