import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/layouts/notebook/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { Lightbox } from 'fumadocs-ui/components/image-zoom';
import { getMDXComponents } from '@/components/mdx';
import { AskAIDropdown } from '@/components/ai/page-actions';
import { notesSource } from '@/lib/source';
import { getPageImageUrl } from '@/lib/shared';

export default async function Page(props: PageProps<'/notes/[[...slug]]'>) {
  const { slug } = await props.params;
  const page = notesSource.getPage(slug);
  if (!page) notFound();
  const MDX = page.data.body;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      tableOfContent={{ style: 'block' }}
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
          <MDX components={getMDXComponents({ a: createRelativeLink(notesSource, page) })} />
        </Lightbox>
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return notesSource.generateParams();
}

export async function generateMetadata(props: PageProps<'/notes/[[...slug]]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const page = notesSource.getPage(slug);
  if (!page) notFound();
  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: { images: getPageImageUrl(page) },
  };
}
