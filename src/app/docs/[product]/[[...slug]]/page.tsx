import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  AskAIDropdown,
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from '@/layouts/spacious/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { Lightbox } from 'fumadocs-ui/components/image-zoom';
import { getMDXComponents } from '@/components/mdx';
import { isProductSlug, productSources } from '@/lib/source';
import { getPageImageUrl } from '@/lib/shared';

export default async function Page(props: PageProps<'/docs/[product]/[[...slug]]'>) {
  const { product, slug } = await props.params;
  if (!isProductSlug(product)) notFound();
  const source = productSources[product];
  const page = source.getPage(slug);
  if (!page) notFound();
  const MDX = page.data.body;

  // BandMusic 首页是定制页面：仅渲染 MDX 内容（含头部卡片），无标题头部、TOC、面包屑与翻页
  const isCustomHome = product === 'bandmusic' && !slug;

  if (isCustomHome) {
    return (
      <DocsPage
        toc={[]}
        tableOfContent={{ enabled: false, style: 'block' }}
        tableOfContentPopover={{ enabled: false, style: 'block' }}
        breadcrumb={{ enabled: false }}
        footer={{ enabled: false }}
      >
        <DocsBody>
          <h1 className="sr-only">{page.data.title}</h1>
          <Lightbox>
            <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
          </Lightbox>
        </DocsBody>
      </DocsPage>
    );
  }

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      tableOfContent={{ style: 'block' }}
      tableOfContentPopover={{ style: 'block' }}
    >
      <div className="flex flex-row gap-4 items-start border-b pb-6">
        <div className="min-w-0 flex-1">
          <DocsTitle>{page.data.title}</DocsTitle>
          <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
        </div>
        <AskAIDropdown markdownUrl={`${page.url}.md`} className="mt-1.5" />
      </div>
      <DocsBody>
        <Lightbox>
          <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
        </Lightbox>
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return Object.entries(productSources).flatMap(([product, source]) =>
    source.generateParams().map(({ slug }) => ({ product, slug })),
  );
}

export async function generateMetadata(
  props: PageProps<'/docs/[product]/[[...slug]]'>,
): Promise<Metadata> {
  const { product, slug } = await props.params;
  if (!isProductSlug(product)) notFound();
  const page = productSources[product].getPage(slug);
  if (!page) notFound();
  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: { images: getPageImageUrl(page) },
  };
}
