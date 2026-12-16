import type { ComponentType, Dispatch } from 'react';

export type AppId = 'aboutMe' | 'contact' | 'settings';

export const APP_IDS: AppId[] = ['aboutMe', 'contact', 'settings'];

export interface WindowState {
    open: boolean;
    minimized: boolean;
    maximized: boolean;
    z: number;
    x: number;
    y: number;
}

export interface TrayState {
    wifi: boolean;
    mute: boolean;
}

export interface OsState {
    phase: 'locked' | 'desktop';
    windows: Record<AppId, WindowState>;
    wallpaper: number;
    tray: TrayState;
}

export type OsAction =
    | { type: 'unlock' }
    | { type: 'lock' }
    | { type: 'open'; appId: AppId }
    | { type: 'focus'; appId: AppId }
    | { type: 'minimize'; appId: AppId }
    | { type: 'toggleMaximize'; appId: AppId }
    | { type: 'close'; appId: AppId }
    | { type: 'move'; appId: AppId; x: number; y: number }
    | { type: 'setWallpaper'; index: number }
    | { type: 'toggleWifi' }
    | { type: 'toggleMute' };

export interface AppProps {
    state: OsState;
    dispatch: Dispatch<OsAction>;
}

export interface AppDefinition {
    id: AppId;
    name: string;
    icon: string;
    width: number;
    height: number;
    component: ComponentType<AppProps>;
}
