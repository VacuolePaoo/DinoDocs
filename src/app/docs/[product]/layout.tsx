import { notFound } from 'next/navigation';
import { DocsLayout } from '@/layouts/spacious';
import { isProductSlug, productSources, type ProductSlug } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';
import { Brand } from '@/components/brand';

// 各文档集桌面端内容区宽度,未列出的使用默认 760px;full 页面固定 1200px 不受影响
const PAGE_WIDTH: Partial<Record<ProductSlug, string>> = {
  bandmusic: '960px',
};

export default async function Layout(props: LayoutProps<'/docs/[product]'>) {
  const { product } = await props.params;
  if (!isProductSlug(product)) notFound();
  const title = productSources[product].getPageTree().name;

  return (
    <DocsLayout
      {...baseOptions()}
      nav={{ title: <Brand title={String(title)} />, url: `/docs/${product}` }}
      tree={productSources[product].getPageTree()}
      tabs={false}
      pageWidth={PAGE_WIDTH[product]}
    >
      {props.children}
    </DocsLayout>
  );
}

export function generateStaticParams() {
  return Object.keys(productSources).map((product) => ({ product }));
}
