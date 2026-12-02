import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName } from './shared';
import { Brand } from '@/components/brand';
import { ThemeToggle } from '@/components/theme-toggle';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: <Brand title={appName} /> },
    slots: { themeSwitch: ThemeToggle },
  };
}

export function homeOptions(): BaseLayoutProps {
  return {
    ...baseOptions(),
  };
}
