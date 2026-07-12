import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  Clipboard,
  Download,
  Expand,
  FlipHorizontal,
  Play,
  Shield,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useWebcam } from './useWebcam';
export function WebcamTester() {
  const cam = useWebcam();
  const [mirror, setMirror] = useState(true);
  const [shot, setShot] = useState('');
  const info = useMemo(
    () => ({
      permission: cam.permission,
      camera: cam.devices.find((d) => d.deviceId === cam.selected)?.label || 'Camera',
      resolution:
        cam.metrics.width && cam.metrics.height
          ? `${cam.metrics.width}×${cam.metrics.height}`
          : 'Waiting',
      fps: cam.metrics.frameRate ? `${cam.metrics.frameRate} FPS` : 'Waiting',
      browser: navigator.userAgent,
      secureContext: String(cam.support.secureContext),
    }),
    [cam],
  );
  const capture = () => {
    const v = cam.videoRef.current;
    if (!v) return;
    const c = document.createElement('canvas');
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    const x = c.getContext('2d');
    if (!x) return;
    if (mirror) {
      x.translate(c.width, 0);
      x.scale(-1, 1);
    }
    x.drawImage(v, 0, 0);
    setShot(c.toDataURL('image/png'));
  };
  const copy = async () => navigator.clipboard?.writeText(JSON.stringify(info, null, 2));
  const fullscreen = () => cam.videoRef.current?.parentElement?.requestFullscreen?.();
  return (
    <section id="test" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-[1.45fr_.9fr]">
        <Card className="overflow-hidden p-0">
          <div className="relative aspect-[4/3] min-h-[320px] bg-slate-950 sm:aspect-video">
            <video
              ref={cam.videoRef}
              autoPlay
              playsInline
              muted
              className={`h-full w-full object-cover transition duration-300 ${mirror ? 'scale-x-[-1]' : ''}`}
              aria-label="Live webcam preview"
            />
            <AnimatePresence>
              {cam.permission !== 'granted' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,.35),transparent_45%),#020617]"
                >
                  <div className="max-w-md p-6 text-center text-white">
                    <Sparkles className="mx-auto mb-5 h-10 w-10 text-blue-300" />
                    <h2 className="text-3xl font-bold">Start your private camera test</h2>
                    <p className="mt-3 text-slate-300">
                      Permission is used only to show a local preview on this page.
                    </p>
                    <Button onClick={() => cam.start(cam.selected)} className="mt-6" size="lg">
                      <Play className="h-4 w-4" />
                      Start camera
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="grid gap-3 border-t border-slate-200 p-4 dark:border-slate-800 sm:grid-cols-4">
            <Button variant="secondary" onClick={() => setMirror(!mirror)}>
              <FlipHorizontal className="h-4 w-4" />
              Mirror
            </Button>
            <Button variant="secondary" onClick={fullscreen}>
              <Expand className="h-4 w-4" />
              Fullscreen
            </Button>
            <Button variant="secondary" onClick={capture}>
              <Camera className="h-4 w-4" />
              Screenshot
            </Button>
            <Button variant="secondary" onClick={copy}>
              <Clipboard className="h-4 w-4" />
              Copy info
            </Button>
          </div>
        </Card>
        <div className="space-y-4">
          <Card>
            <label className="text-sm font-semibold" htmlFor="camera">
              Camera
            </label>
            <select
              id="camera"
              value={cam.selected}
              onChange={(e) => {
                cam.setSelected(e.target.value);
                cam.start(e.target.value);
              }}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950"
            >
              {cam.devices.map((d, i) => (
                <option key={d.deviceId} value={d.deviceId}>
                  {d.label || `Camera ${i + 1}`}
                </option>
              ))}
            </select>
            {cam.error && (
              <p role="alert" className="mt-3 text-sm text-red-500">
                {cam.error}
              </p>
            )}
          </Card>
          <Card>
            <h3 className="flex items-center gap-2 font-bold">
              <Shield className="h-5 w-5 text-emerald-500" />
              Diagnostics
            </h3>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {Object.entries(info)
                .slice(0, 5)
                .map(([k, v]) => (
                  <div key={k} className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-900">
                    <dt className="capitalize text-slate-500">{k}</dt>
                    <dd className="mt-1 break-words font-semibold">{v}</dd>
                  </div>
                ))}
            </dl>
          </Card>
          {shot && (
            <Card>
              <img src={shot} alt="Captured webcam screenshot" className="rounded-2xl" />
              <a
                href={shot}
                download="webcamtest-screenshot.png"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                Download screenshot
              </a>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
