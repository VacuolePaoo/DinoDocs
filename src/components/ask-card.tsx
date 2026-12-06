import Link from "next/link";
import { ArrowRight, ArrowUpRight, QuestionMark } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const ZHIHU_URL = "https://zhuanlan.zhihu.com/p/664680014";
const ASK_URL = "/docs/bandmusic/ask";

/** BandMusic 产品首页的「如何提问」横条：红色强调、自上而下渐隐，移动端上下两行 */
export function AskCard() {
  return (
    <div className="not-prose relative my-6 overflow-hidden rounded-2xl border border-red-500/30 bg-fd-card shadow-xs">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-red-500/15 to-transparent to-60%"
      />

      <div className="relative flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
        <div className="flex items-center">
          <div className="flex size-11 shrink-0 items-center justify-center text-red-500">
            <QuestionMark aria-hidden="true" className="size-5.5" />
          </div>
          <p className="text-xl font-semibold tracking-tight text-fd-foreground">
            如何提问
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <Link
            href={ASK_URL}
            className={cn(
              buttonVariants({ variant: "primary" }),
              "group/ask h-10 w-full gap-1.5 rounded-xl bg-red-500 px-5 text-white hover:bg-red-500/80 sm:w-auto",
            )}
          >
            提问指南
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover/ask:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
