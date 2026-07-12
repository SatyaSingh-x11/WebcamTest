import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BrowserSupport, CameraMetrics, PermissionStateLabel } from '@/types/webcam';
export function useWebcam() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const frames = useRef(0);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selected, setSelected] = useState('');
  const [permission, setPermission] = useState<PermissionStateLabel>('checking');
  const [error, setError] = useState('');
  const [metrics, setMetrics] = useState<CameraMetrics>({});
  const [fps, setFps] = useState(0);
  const support: BrowserSupport = useMemo(
    () => ({
      mediaDevices: !!navigator.mediaDevices?.getUserMedia,
      enumerateDevices: !!navigator.mediaDevices?.enumerateDevices,
      permissions: !!navigator.permissions,
      fullscreen: !!document.fullscreenEnabled,
      clipboard: !!navigator.clipboard,
      secureContext: window.isSecureContext,
    }),
    [],
  );
  const refreshDevices = useCallback(async () => {
    if (!support.enumerateDevices) return;
    const list = await navigator.mediaDevices.enumerateDevices();
    const cams = list.filter((d) => d.kind === 'videoinput');
    setDevices(cams);
    if (!selected && cams[0]) setSelected(cams[0].deviceId);
  }, [selected, support.enumerateDevices]);
  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);
  const start = useCallback(
    async (deviceId?: string) => {
      setError('');
      if (!support.mediaDevices || !support.secureContext) {
        setPermission('unsupported');
        setError('Camera access requires a secure modern browser.');
        return;
      }
      try {
        stop();
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            deviceId: deviceId ? { exact: deviceId } : undefined,
            width: { ideal: 1920 },
            height: { ideal: 1080 },
            frameRate: { ideal: 60 },
          },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        const track = stream.getVideoTracks()[0];
        const settings = track.getSettings();
        setMetrics(settings);
        setPermission('granted');
        await refreshDevices();
      } catch (e) {
        const name = e instanceof DOMException ? e.name : 'Error';
        setPermission(name === 'NotAllowedError' ? 'denied' : 'prompt');
        setError(
          name === 'NotAllowedError'
            ? 'Camera permission was denied. Enable access in your browser settings.'
            : 'We could not start your camera. Check that it is connected and not in use.',
        );
      }
    },
    [refreshDevices, stop, support.mediaDevices, support.secureContext],
  );
  useEffect(() => {
    if (!support.permissions) {
      setPermission('prompt');
      return;
    }
    navigator.permissions
      .query({ name: 'camera' as PermissionName })
      .then((s) => {
        setPermission(s.state as PermissionStateLabel);
        s.onchange = () => setPermission(s.state as PermissionStateLabel);
      })
      .catch(() => setPermission('prompt'));
  }, [support.permissions]);
  useEffect(() => {
    navigator.mediaDevices?.addEventListener?.('devicechange', refreshDevices);
    refreshDevices();
    return () => navigator.mediaDevices?.removeEventListener?.('devicechange', refreshDevices);
  }, [refreshDevices]);
  useEffect(() => () => stop(), [stop]);
  useEffect(() => {
    let raf = 0,
      last = performance.now(),
      count = 0;
    const tick = (now: number) => {
      count++;
      frames.current = count;
      if (now - last >= 1000) {
        setFps(Math.round((count * 1000) / (now - last)));
        count = 0;
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return {
    videoRef,
    devices,
    selected,
    setSelected,
    permission,
    error,
    metrics: { ...metrics, frameRate: fps || metrics.frameRate },
    support,
    start,
    stop,
    refreshDevices,
  };
}
