import { Camera, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function Header({ dark, setDark }: { dark: boolean; setDark: (v: boolean) => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2 font-black">
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-blue-600 text-white">
            <Camera className="h-5 w-5" />
          </span>
          WebcamTest
        </a>
        <div className="flex items-center gap-2">
          <a
            className="hidden text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:block"
            href="#faq"
          >
            FAQ
          </a>
          <Button asChild size="sm">
            <a href="#test">Test camera</a>
          </Button>
          <Button
            aria-label="Toggle theme"
            variant="ghost"
            size="sm"
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </nav>
    </header>
  );
}
