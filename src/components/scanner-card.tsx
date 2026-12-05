'use client';

import Scanner from '@/components/scanner';

/** 产品文档首页的头部卡片：Scanner 扫描线背景 + 底部下深上浅遮罩显示产品名 */
export function ScannerCard({ title }: { title: string }) {
  return (
    <div className="not-prose relative my-4 h-44 overflow-hidden rounded-xl border sm:h-52">
      <div className="absolute inset-0 bg-[#05070d]">
        <Scanner
          color1="#1e3a8a"
          color2="#60a5fa"
          color3="#ffffff"
          speed={0.5}
          sweepSpeed={0.3}
          sweepWidth={1.6}
          trail={0.5}
          ripple={0.22}
          bandDensity={11}
          glow={0.6}
          scanDirection="diagonal"
          colorSpread={0.7}
          scanline
          scanlineIntensity={0.5}
          mouseInteraction
          clickEffect="ping"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(5,9,20,0.78)_100%)]"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-end p-5">
        <p className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">{title}</p>
      </div>
    </div>
  );
}
