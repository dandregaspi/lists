import { NextResponse } from "next/server";
import { Post } from "@/types/user";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "development";

  try {
    const res = await fetch(
      `https://apimocker.com/posts/search?q=${encodeURIComponent(q)}`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch posts" },
        { status: res.status }
      );
    }

    const response = await res.json();
    const posts: Post[] = Array.isArray(response) ? response : response.data || response.posts || [];
    return NextResponse.json(posts);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
