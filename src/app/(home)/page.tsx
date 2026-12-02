import HomeClient from '@/components/home-client';

export default function HomePage() {
  const now = new Date();
  // 构建时间固定按 UTC+8 展示,不受构建机时区(如 Vercel 的 UTC)影响
  const cstFormat = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const builtAt = cstFormat.format(now);
  const copyrightYear = cstFormat.formatToParts(now).find((part) => part.type === 'year')!.value;

  return (
    <HomeClient
      builtAt={builtAt}
      copyrightYear={copyrightYear}
    />
  );
}
