import defaultMdxComponents from 'fumadocs-ui/mdx';
import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

// 全站 Markdown 图片：圆角 + 细边框 + 浅阴影，灯箱放大图不受影响
const imageStyles = 'rounded-xl border shadow-xs';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    img: (props) => (
      <ImageZoom
        {...(props as ComponentProps<typeof ImageZoom>)}
        className={cn(imageStyles, (props as { className?: string }).className)}
      />
    ),
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
