import { Hero } from "@/components/Hero";
import { UsersList } from "@/components/UsersList";
import { User, Post } from "@/types/user";

async function getUsers(): Promise<User[]> {
  try {
    const res = await fetch("https://apimocker.com/users", {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const response = await res.json();
    return Array.isArray(response) ? response : response.data || [];
  } catch {
    return [];
  }
}

async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch("https://apimocker.com/posts/search?q=development", {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const response = await res.json();
    return Array.isArray(response) ? response : response.data || response.posts || [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const [users, posts] = await Promise.all([getUsers(), getPosts()]);

  return (
    <>
      <Hero />
      <UsersList initialUsers={users} initialPosts={posts} />
    </>
  );
}
