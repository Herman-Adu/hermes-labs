import Link from "next/link";
import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";
import { blogPosts } from "@/data/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

// Generate static params from blog data slugs
export async function generateStaticParams() {
  return blogPosts
    .filter((p) => p.slug)
    .map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-mono text-2xl text-white mb-4">Post not found</h1>
            <Link href="/blog" className="text-orange-400 underline underline-offset-2 font-mono text-sm">
              ← BACK_TO_BLOG
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // Dynamically import the MDX file
  let MDXContent: React.ComponentType;
  try {
    const mod = await import(`@/content/blog/${slug}.mdx`);
    MDXContent = mod.default;
  } catch {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-mono text-2xl text-white mb-4">Content not found</h1>
            <Link href="/blog" className="text-orange-400 underline underline-offset-2 font-mono text-sm">
              ← BACK_TO_BLOG
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="bg-[#0a0a0a] min-h-screen">
        <article className="max-w-3xl mx-auto px-6 py-24">
          {/* Meta header */}
          <div className="mb-12">
            <Link
              href="/blog"
              className="font-mono text-[10px] text-orange-400/60 tracking-widest hover:text-orange-400 transition-colors mb-6 inline-block"
            >
              ← BACK_TO_BLOG
            </Link>
            <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap gap-3 items-center text-xs font-mono text-gray-500">
              {post.date && <span>{post.date}</span>}
              {post.tags?.map((tag) => (
                <span key={tag} className="text-orange-400/50 uppercase tracking-wider">
                  #{tag}
                </span>
              ))}
              {post.author && <span className="text-gray-600">by {post.author}</span>}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-orange-500/20 via-orange-500/5 to-transparent mb-12" />

          {/* MDX content */}
          <div className="prose-custom">
            <MDXContent />
          </div>

          {/* Footer nav */}
          <div className="mt-16 pt-8 border-t border-orange-500/10">
            <Link
              href="/blog"
              className="font-mono text-sm text-orange-400 hover:text-orange-300 transition-colors"
            >
              ← BACK_TO_BLOG
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}