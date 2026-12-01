// 2026-11-30: per-post share image with the post's own title (see lib/og.jsx).
import { BLOG_POSTS } from '../../../lib/blogData';
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '../../../lib/og';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Embra Technologies guide for home service businesses';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default function Image({ params }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  return ogImage({ eyebrow: 'Guide', title: post ? post.title : 'Guides for home service businesses' });
}
