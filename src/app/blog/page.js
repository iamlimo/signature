import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { client } from "../../sanity/client";
import { urlFor } from "../../sanity/imageUrl";
import "./Blog.css";

const POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...24]{
  _id,
  title,
  excerpt,
  publishedAt,
  mainImage,
  "slug": slug.current
}`;

export const metadata = {
  title: "Blog | Signature Pictures Network",
  description: "Stories, insights and updates from Signature Pictures Network.",
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await client.fetch(POSTS_QUERY);

  return (
    <>
      <Navbar />
      <main className="blog-page">
        <header className="blog-hero">
          <span className="section-kicker">Journal</span>
          <h1>Stories from Signature</h1>
          <p>News, production stories and ideas from our creative team.</p>
        </header>

        {posts.length ? (
          <section className="blog-grid" aria-label="Blog posts">
            {posts.map((post) => (
              <article className="blog-card" key={post._id}>
                <Link href={`/blog/${post.slug}`} className="blog-card__image">
                  {post.mainImage ? (
                    <Image
                      src={urlFor(post.mainImage)
                        .width(900)
                        .height(600)
                        .fit("crop")
                        .url()}
                      alt={post.mainImage.alt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="blog-card__placeholder">
                      Signature Stories
                    </div>
                  )}
                </Link>
                <div className="blog-card__body">
                  {post.publishedAt && (
                    <time dateTime={post.publishedAt}>
                      {new Intl.DateTimeFormat("en", {
                        dateStyle: "long",
                      }).format(new Date(post.publishedAt))}
                    </time>
                  )}
                  <h2>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  {post.excerpt && <p>{post.excerpt}</p>}
                  <Link className="blog-read-link" href={`/blog/${post.slug}`}>
                    Read story →
                  </Link>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className="blog-empty">
            <h2>No stories published yet</h2>
            <p>Add your first post in the Sanity Studio.</p>
            <a
              className="hero-btn"
              href="http://localhost:3333"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Studio
            </a>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
