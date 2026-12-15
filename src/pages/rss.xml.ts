import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('blog');
  return rss({
    title: '机场 jichangcom.click 专栏文章',
    description: '专业机场推荐、套餐价格对比、IPLC/IEPL/BGP 线路科普与全平台客户端教程。',
    site: context.site ?? 'https://jichangcom.click',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishDate),
      description: post.data.description,
      link: `/blog/${post.id}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
