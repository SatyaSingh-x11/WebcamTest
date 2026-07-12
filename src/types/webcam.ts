export type PermissionStateLabel = 'granted' | 'prompt' | 'denied' | 'unsupported' | 'checking';
export interface CameraMetrics {
  width?: number;
  height?: number;
  frameRate?: number;
  aspectRatio?: number;
  facingMode?: string;
  deviceId?: string;
  groupId?: string;
}
export interface BrowserSupport {
  mediaDevices: boolean;
  enumerateDevices: boolean;
  permissions: boolean;
  fullscreen: boolean;
  clipboard: boolean;
  secureContext: boolean;
}
