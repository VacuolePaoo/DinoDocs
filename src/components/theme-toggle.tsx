'use client';

import { Moon, Sun } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/cn';

const noop = () => () => {};

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const currentTheme = mounted
    ? (resolvedTheme ?? (theme === 'dark' ? 'dark' : 'light'))
    : null;

  const toggleTheme = () => {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  };

  const iconTransition = reduceMotion
    ? { duration: 0 }
    : {
        type: 'spring' as const,
        stiffness: 280,
        damping: 24,
        mass: 0.8,
        opacity: { duration: 0.2 },
        filter: { duration: 0.2 },
      };

  return (
    <button
      type="button"
      data-theme-toggle=""
      aria-label={currentTheme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
      title={currentTheme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
      onClick={toggleTheme}
      className={cn(
        buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
        'relative size-8 shrink-0 overflow-hidden rounded-full text-fd-muted-foreground',
        className,
      )}
    >
      <motion.span
        initial={false}
        animate={
          currentTheme === 'light'
            ? { opacity: 1, rotate: 0, scale: 1, filter: 'blur(0px)' }
            : { opacity: 0, rotate: -90, scale: 0.45, filter: 'blur(4px)' }
        }
        transition={iconTransition}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Sun aria-hidden="true" />
      </motion.span>
      <motion.span
        initial={false}
        animate={
          currentTheme === 'dark'
            ? { opacity: 1, rotate: 0, scale: 1, filter: 'blur(0px)' }
            : { opacity: 0, rotate: 90, scale: 0.45, filter: 'blur(4px)' }
        }
        transition={iconTransition}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Moon aria-hidden="true" />
      </motion.span>
    </button>
  );
}
