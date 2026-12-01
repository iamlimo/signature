import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { client } from "../../../sanity/client";
import { urlFor } from "../../../sanity/imageUrl";
import "../Blog.css";

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  title,
  excerpt,
  publishedAt,
  mainImage,
  body
}`;

const SLUGS_QUERY = `*[_type == "post" && defined(slug.current)][]{"slug": slug.current}`;

export async function generateStaticParams() {
  const posts = await client.withConfig({ useCdn: false }).fetch(SLUGS_QUERY);
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await client.fetch(POST_QUERY, { slug });
  if (!post) return { title: "Post not found" };
  return {
    title: `${post.title} | Signature Pictures Network`,
    description: post.excerpt,
  };
}

export const revalidate = 60;

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await client.fetch(POST_QUERY, { slug });
  if (!post) notFound();

  const components = {
    block: {
      h2: ({ children }) => <h2>{children}</h2>,
      h3: ({ children }) => <h3>{children}</h3>,
      normal: ({ children }) => <p>{children}</p>,
      blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    },
    marks: {
      link: ({ children, value }) => (
        <a
          href={value?.href}
          target={value?.href?.startsWith("/") ? undefined : "_blank"}
          rel="noopener noreferrer"
        >
          {children}
        </a>
      ),
    },
    types: {
      image: ({ value }) =>
        value?.asset ? (
          <figure className="blog-article__figure">
            <Image
              src={urlFor(value).width(1200).height(800).fit("max").url()}
              alt={value.alt || ""}
              width={1200}
              height={800}
              sizes="(max-width: 900px) 100vw, 800px"
            />
            {value.alt && <figcaption>{value.alt}</figcaption>}
          </figure>
        ) : null,
    },
  };

  return (
    <>
      <Navbar />
      <main className="blog-article">
        <Link className="blog-back" href="/blog">
          ← Back to journal
        </Link>
        <header className="blog-article__header">
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(
                new Date(post.publishedAt),
              )}
            </time>
          )}
          <h1>{post.title}</h1>
          {post.excerpt && (
            <p className="blog-article__excerpt">{post.excerpt}</p>
          )}
        </header>
        {post.mainImage && (
          <div className="blog-article__cover">
            <Image
              src={urlFor(post.mainImage)
                .width(1400)
                .height(820)
                .fit("crop")
                .url()}
              alt={post.mainImage.alt || post.title}
              fill
              sizes="(max-width: 900px) 100vw, 1000px"
            />
          </div>
        )}
        {post.body && (
          <article className="blog-article__body">
            <PortableText value={post.body} components={components} />
          </article>
        )}
      </main>
      <Footer />
    </>
  );
}
