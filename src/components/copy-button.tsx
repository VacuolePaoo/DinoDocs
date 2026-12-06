'use client';

import { Tooltip } from '@base-ui/react/tooltip';
import { Check, Copy, TriangleExclamationPoint } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/cn';

export type CopyStatus = 'idle' | 'copied' | 'failed';

const FEEDBACK: Record<CopyStatus, string> = {
  idle: '复制',
  copied: '已复制',
  failed: '复制失败',
};
const ICON: Record<CopyStatus, typeof Copy> = {
  idle: Copy,
  copied: Check,
  failed: TriangleExclamationPoint,
};
const RESET_DELAY = 2000;

/** 优先走 Clipboard API，非安全上下文或权限被拒时退回到 execCommand */
async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 继续尝试下面的降级方案
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
  }
}

/**
 * 复制按钮：触发器外观由调用方通过 className / children 决定，
 * 复制结果的文字只通过 tooltip 反馈（悬停提示「复制」，点击后显示「已复制 / 复制失败」），图标同步切换为对勾 / 感叹号。
 */
export function CopyButton({
  value,
  label = '复制',
  className,
  children,
}: {
  /** 要写入剪贴板的内容 */
  value: string;
  /** 无障碍名称，同时作为悬停提示 */
  label?: string;
  className?: string;
  children?: ReactNode;
}) {
  const [status, setStatus] = useState<CopyStatus>('idle');
  // 触发后强制展开提示，键盘与触屏用户也能看到结果
  const [hovered, setHovered] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onCopy = async () => {
    setStatus((await writeClipboard(value)) ? 'copied' : 'failed');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), RESET_DELAY);
  };

  const Icon = ICON[status];

  return (
    <Tooltip.Root open={hovered || status !== 'idle'} onOpenChange={setHovered}>
      <Tooltip.Trigger
        render={
          <button
            type="button"
            onClick={onCopy}
            aria-label={label}
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
              'group/copy text-fd-muted-foreground',
              className,
            )}
          />
        }
      >
        {children}
        <Icon
          key={status}
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0 transition-[opacity,scale] duration-200 starting:scale-50 starting:opacity-0',
            status === 'idle' &&
              'opacity-70 group-hover/copy:text-fd-primary group-focus-visible/copy:text-fd-primary',
            status === 'copied' && 'text-fd-primary',
            status === 'failed' && 'text-red-600 dark:text-red-400',
          )}
        />
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner side="top" sideOffset={8} className="z-50">
          <Tooltip.Popup className="rounded-lg border bg-fd-popover px-2 py-1 text-xs font-medium text-fd-popover-foreground shadow-md data-open:animate-fd-popover-in data-closed:animate-fd-popover-out">
            {status === 'idle' ? label : FEEDBACK[status]}
            <span role="status" className="sr-only">
              {status !== 'idle' ? FEEDBACK[status] : ''}
            </span>
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
