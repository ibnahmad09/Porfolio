import { useReducer } from 'react';

import { APP_IDS, type AppId, type OsAction, type OsState, type WindowState } from '../../types/os';

function initialWindows(): Record<AppId, WindowState> {
    return Object.fromEntries(
        APP_IDS.map((id, index) => [
            id,
            {
                open: false,
                minimized: false,
                maximized: false,
                z: index + 1,
                x: 64 + index * 28,
                y: 48 + index * 28,
            },
        ]),
    ) as Record<AppId, WindowState>;
}

export const initialOsState: OsState = {
    phase: 'locked',
    windows: initialWindows(),
    wallpaper: 1,
    tray: { wifi: true, mute: false },
};

function nextZ(windows: Record<AppId, WindowState>): number {
    return Math.max(...Object.values(windows).map((w) => w.z)) + 1;
}

function updateWindow(state: OsState, appId: AppId, patch: Partial<WindowState>): Record<AppId, WindowState> {
    return { ...state.windows, [appId]: { ...state.windows[appId], ...patch } };
}

export function osReducer(state: OsState, action: OsAction): OsState {
    switch (action.type) {
        case 'unlock':
            return { ...state, phase: 'desktop' };
        case 'lock':
            return { ...state, phase: 'locked' };
        case 'open':
            return {
                ...state,
                windows: updateWindow(state, action.appId, {
                    open: true,
                    minimized: false,
                    z: nextZ(state.windows),
                }),
            };
        case 'focus':
            return state.windows[action.appId].open
                ? { ...state, windows: updateWindow(state, action.appId, { z: nextZ(state.windows) }) }
                : state;
        case 'minimize':
            return { ...state, windows: updateWindow(state, action.appId, { minimized: true }) };
        case 'toggleMaximize':
            return {
                ...state,
                windows: updateWindow(state, action.appId, {
                    maximized: !state.windows[action.appId].maximized,
                    minimized: false,
                    z: nextZ(state.windows),
                }),
            };
        case 'close':
            return {
                ...state,
                windows: updateWindow(state, action.appId, {
                    open: false,
                    minimized: false,
                    maximized: false,
                }),
            };
        case 'move':
            return {
                ...state,
                windows: updateWindow(state, action.appId, { x: action.x, y: action.y }),
            };
        case 'setWallpaper':
            return { ...state, wallpaper: action.index };
        case 'toggleWifi':
            return { ...state, tray: { ...state.tray, wifi: !state.tray.wifi } };
        case 'toggleMute':
            return { ...state, tray: { ...state.tray, mute: !state.tray.mute } };
    }
}

export function useDesktop() {
    return useReducer(osReducer, initialOsState);
}
