import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { CopyButton } from '@/components/copy-button';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import qqGroupQr from '@/images/qq-bandmusic.png';

const GROUP_NAME = '马达音乐交流群';
const GROUP_NUMBER = '1124495331';
const GROUP_URL = 'https://qm.qq.com/q/sIip9zj320';

/** BandMusic 产品首页的 QQ 交流群卡片：二维码随深浅色反色显示，群号点击可复制 */
export function QQGroupCard() {
  return (
    <div className="not-prose relative my-6 overflow-hidden rounded-2xl border bg-fd-card shadow-xs">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-[at_100%_0%] from-fd-primary/10 to-transparent to-60%"
      />

      <div className="relative flex flex-col items-center gap-5 p-5 sm:flex-row sm:gap-6 sm:p-6">
        <div className="flex size-36 shrink-0 items-center justify-center rounded-2xl border bg-white p-3 dark:border-white/10 dark:bg-[#0b1120]">
          <Image
            src={qqGroupQr}
            alt={`${GROUP_NAME}的 QQ 群二维码`}
            className="size-full dark:invert"
            sizes="144px"
            loading="eager"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center text-center sm:items-start sm:text-left">
          <p className="text-xl font-semibold tracking-tight text-fd-foreground">{GROUP_NAME}</p>
          <p className="mt-1 text-sm leading-6 text-fd-muted-foreground">
            遇到问题或有建议，欢迎进群交流
          </p>

          <CopyButton
            value={GROUP_NUMBER}
            label={`复制群号 ${GROUP_NUMBER}`}
            className={cn(
              'mt-3 h-9 gap-2.5 rounded-xl border bg-fd-background pe-2 ps-3',
              'hover:border-fd-primary/50 hover:bg-fd-primary/10',
            )}
          >
            <span className="text-xs">群号</span>
            <span className="font-mono text-sm font-medium tracking-wide text-fd-foreground tabular-nums">
              {GROUP_NUMBER}
            </span>
          </CopyButton>
        </div>

        <a
          href={GROUP_URL}
          target="_blank"
          rel="noreferrer"
          className={cn(
            buttonVariants({ variant: 'primary' }),
            'group/join h-10 w-full shrink-0 gap-1.5 rounded-xl px-5 sm:w-auto',
          )}
        >
          加入 QQ 群
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover/join:translate-x-0.5 group-hover/join:-translate-y-0.5"
          />
        </a>
      </div>
    </div>
  );
}
