'use client';
import { type ComponentProps, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLinkIcon,
  Sparkles,
  TextIcon,
} from 'lucide-react';
import { cn } from '../../lib/cn';
import { useCopyButton } from 'fumadocs-ui/utils/use-copy-button';
import { Popover, PopoverTrigger, PopoverContent } from '../ui/popover';
import { buttonVariants } from '../ui/button';
import { useTranslations } from '@fuma-translate/react';

const cache = new Map<string, string>();

/**
 * see https://fumadocs.dev/docs/next/integrations/llms to customize.
 */
export function AskAIDropdown({
  markdownUrl: _markdownUrl,
  ...props
}: ComponentProps<'button'> & {
  /**
   * A URL to fetch the raw Markdown/MDX content of page
   */
  markdownUrl: string;
}) {
  const markdownUrl = withBasePath(_markdownUrl);
  const t = useTranslations({ note: 'page actions' });
  const [isLoading, setLoading] = useState(false);
  const [checked, onClick] = useCopyButton(async () => {
    const cached = cache.get(markdownUrl);
    if (cached) return navigator.clipboard.writeText(cached);

    setLoading(true);

    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/plain': fetch(markdownUrl).then(async (res) => {
            if (!res.ok) throw new Error(`Failed to fetch ${markdownUrl}: ${res.status}`);
            const content = await res.text();
            if (process.env.NODE_ENV === 'production') cache.set(markdownUrl, content);
            return content;
          }),
        }),
      ]);
    } finally {
      setLoading(false);
    }
  });
  const [promptChecked, onPromptClick] = useCopyButton(() => {
    // the prompt is built on click to exclude query and hash from the URL
    const pageUrl = window.location.href.split(/[?#]/)[0];
    return navigator.clipboard.writeText(
      t('Read {url}, I want to ask questions about it.', { variables: { url: pageUrl } }),
    );
  });

  return (
    <Popover>
      <PopoverTrigger
        disabled={isLoading}
        aria-live="polite"
        {...props}
        className={() =>
          cn(
            buttonVariants({
              variant: 'secondary',
              size: 'sm',
            }),
            'gap-2 [&_svg]:size-3.5 [&_svg]:text-fd-muted-foreground data-[popup-open]:bg-fd-accent data-[popup-open]:text-fd-accent-foreground',
            props.className,
          )
        }
      >
        {props.children ?? (
          <>
            <Sparkles />
            {t('Ask AI')}
          </>
        )}
        <ChevronDown />
      </PopoverTrigger>
      <PopoverContent className="flex flex-col p-1 min-w-44">
        <button
          type="button"
          aria-live="polite"
          onClick={onPromptClick}
          className="text-sm p-2 rounded-lg inline-flex items-center gap-2 hover:text-fd-accent-foreground hover:bg-fd-accent [&_svg]:size-4"
        >
          {promptChecked ? <Check /> : <Sparkles />}
          {promptChecked ? t('Copied Prompt') : t('Copy Prompt')}
        </button>
        <button
          type="button"
          disabled={isLoading}
          aria-live="polite"
          onClick={onClick}
          className="text-sm p-2 rounded-lg inline-flex items-center gap-2 hover:text-fd-accent-foreground hover:bg-fd-accent [&_svg]:size-4"
        >
          {checked ? <Check /> : <Copy />}
          {checked ? t('Copied Markdown') : t('Copy Markdown')}
        </button>
        <a
          href={markdownUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="text-sm p-2 rounded-lg inline-flex items-center gap-2 hover:text-fd-accent-foreground hover:bg-fd-accent [&_svg]:size-4"
        >
          <TextIcon />
          {t('View Markdown')}
          <ExternalLinkIcon className="text-fd-muted-foreground size-3.5 ms-auto" />
        </a>
      </PopoverContent>
    </Popover>
  );
}

function withBasePath(href: string) {
  // ignore external
  if (href.match(/^\w+:/) || href.startsWith('//')) return href;

  // only typed on Vite, destructuring would make Vite inline the whole env object
  const base = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '';
  return base.replace(/\/$/, '') + href;
}
