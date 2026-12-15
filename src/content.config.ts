import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      '核心机场推荐',
      '品牌深度评测',
      '套餐与价格',
      '线路与网络知识',
      '购买与风险',
      '客户端教程',
    ]),
    primaryKeyword: z.string(),
    publishDate: z.string(),
    updatedDate: z.string(),
    verifiedDate: z.string(),
    directAnswer: z.string(),
    scope: z.string(),
    limitation: z.string(),
    sources: z.array(z.string()),
    isPillar: z.boolean().default(false),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { blog };
