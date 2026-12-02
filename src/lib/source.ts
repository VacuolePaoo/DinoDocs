import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import type { InferPageType } from 'fumadocs-core/source';

const notes = defineDocs({
  dir: 'content/notes',
  docs: {
    schema: pageSchema,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

const moments = defineDocs({
  dir: 'content/docs/moments',
  docs: {
    schema: pageSchema,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

const cupertino = defineDocs({
  dir: 'content/docs/cupertino',
  docs: {
    schema: pageSchema,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

const bandmusic = defineDocs({
  dir: 'content/docs/bandmusic',
  docs: {
    schema: pageSchema,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const notesSource = loader({
  baseUrl: '/notes',
  source: notes.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export const momentsSource = loader({
  baseUrl: '/docs/moments',
  source: moments.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export const cupertinoSource = loader({
  baseUrl: '/docs/cupertino',
  source: cupertino.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export const bandmusicSource = loader({
  baseUrl: '/docs/bandmusic',
  source: bandmusic.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export const productSources = {
  moments: momentsSource,
  cupertino: cupertinoSource,
  bandmusic: bandmusicSource,
};

export type ProductSlug = keyof typeof productSources;
export type NotesPage = InferPageType<typeof notesSource>;
export type ProductPage = InferPageType<(typeof productSources)[ProductSlug]>;

type MarkdownPage = {
  data: {
    getText: (type: 'processed') => Promise<string>;
  };
};

export const productCollections: {
  slug: ProductSlug;
  title: string;
  description: string;
  icon: 'Images' | 'PanelsTopLeft' | 'AudioLines';
}[] = [
  { slug: 'moments', title: 'Moments', description: '零成本自部署Serverless方案说说，支持可见控制、内容接口', icon: 'Images' },
  { slug: 'cupertino', title: 'Astro Cupertino', description: '使用Astro框架开发的Cupertino风格博客，拥有飞快的构建速度、完美SEO和无障碍', icon: 'PanelsTopLeft' },
  { slug: 'bandmusic', title: 'BandMusic', description: '小米手环9-10 使用线性马达播放音乐', icon: 'AudioLines' },
];

export const noteCollections: {
  slug: string;
  title: string;
  description: string;
  icon: 'CodeXml' | 'GraduationCap';
}[] = [
  { slug: 'dev', title: '技术经验', description: '项目实践、踩坑经验、开发经验积累，也有自用工具、提示词和网站收藏', icon: 'CodeXml' },
  { slug: 'study', title: '高中生存指南', description: '随笔记录：高中经历、学习资源、心态等', icon: 'GraduationCap' },
];

export function isProductSlug(value: string): value is ProductSlug {
  return value in productSources;
}

function createLlms(source: typeof notesSource, title: string) {
  return llms(source, {
    renderName: (node) => String(node.name),
    renderDescription: (node) =>
      'description' in node && node.description
        ? String(node.description)
        : `${title}的独立文档索引。`,
    renderPage: async (page: NotesPage) => `# ${page.data.title} (${page.url})

${await (page as unknown as MarkdownPage).data.getText('processed')}`,
  });
}

export const notesLlms = createLlms(notesSource, '笔记');
export const productLlms = {
  moments: createLlms(momentsSource, 'Moments'),
  cupertino: createLlms(cupertinoSource, 'Astro Cupertino'),
  bandmusic: createLlms(bandmusicSource, 'BandMusic'),
};
