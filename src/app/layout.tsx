import { SearchProvider } from '@/components/search-provider';
import { siteConfig } from '@/config';
import './global.css';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: { default: 'DinoDocs', template: '%s | DinoDocs' },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  const { umami } = siteConfig.analytics;

  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        {umami.enabled && (
          <script
            defer
            src={umami.scriptUrl}
            data-host-url={umami.hostUrl}
            data-website-id={umami.websiteId}
          />
        )}
      </head>
      <body className="flex flex-col min-h-screen">
        <SearchProvider>{children}</SearchProvider>
      </body>
    </html>
  );
}
