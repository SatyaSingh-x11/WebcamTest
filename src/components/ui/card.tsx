import { cn } from '@/lib/utils';
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-slate-200/70 bg-white/75 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/65',
        className,
      )}
      {...props}
    />
  );
}
