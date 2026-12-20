import { ImageResponse } from "next/og";
import { allBlogs } from "@/config/blogs";
import { formatDate } from "@/lib/utils";

export const alt = "Blog Post Cover";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const blog = allBlogs.find((b) => b.href === `/blogs/${slug}`);

  if (!blog) {
    return new ImageResponse(
      (
        <div tw="flex h-full w-full items-center justify-center bg-zinc-950 text-zinc-50 text-6xl font-bold">
          Post Not Found
        </div>
      ),
      { ...size }
    );
  }

  return new ImageResponse(
    (
      <div tw="flex flex-col w-full h-full bg-zinc-950 p-16 justify-between border-b-[12px] border-zinc-200">
        <div tw="flex flex-col">
          <h1 tw="text-6xl font-bold text-zinc-50 leading-tight tracking-tight mb-6">
            {blog.title}
          </h1>
          <p tw="text-3xl text-zinc-400 leading-normal">{blog.snippet}</p>
        </div>

        <div tw="flex justify-between items-end w-full">
          <div tw="flex items-center text-2xl text-zinc-300">
            <span tw="font-bold text-zinc-50 mr-4">
              {blog.author || "Sohail Ansari"}
            </span>
            <span tw="text-zinc-500 mr-4">·</span>
            <span>{formatDate(blog.date.toString())}</span>
          </div>

          <div tw="flex text-2xl font-bold text-zinc-400">
            sohail.world/blogs
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
