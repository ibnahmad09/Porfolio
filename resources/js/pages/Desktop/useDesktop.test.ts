import { describe, expect, it } from 'vitest';

import type { OsState } from '../../types/os';
import { initialOsState, osReducer } from './useDesktop';

function opened(): OsState {
    return osReducer(initialOsState, { type: 'open', appId: 'aboutMe' });
}

describe('osReducer', () => {
    it('starts locked with every window closed', () => {
        expect(initialOsState.phase).toBe('locked');
        expect(Object.values(initialOsState.windows).every((w) => !w.open)).toBe(true);
    });

    it('locks and unlocks the session', () => {
        const unlocked = osReducer(initialOsState, { type: 'unlock' });
        expect(unlocked.phase).toBe('desktop');
        expect(osReducer(unlocked, { type: 'lock' }).phase).toBe('locked');
    });

    it('opens a window once and brings it to the front', () => {
        const first = opened();
        expect(first.windows.aboutMe.open).toBe(true);
        expect(first.windows.aboutMe.minimized).toBe(false);
        expect(first.windows.aboutMe.z).toBeGreaterThan(first.windows.contact.z);

        const second = osReducer(first, { type: 'open', appId: 'contact' });
        const refocused = osReducer(second, { type: 'open', appId: 'aboutMe' });
        expect(refocused.windows.aboutMe.z).toBeGreaterThan(refocused.windows.contact.z);
        expect(refocused.windows.contact.open).toBe(true);
    });

    it('minimizes, maximizes, closes and resets state on close', () => {
        const minimized = osReducer(opened(), { type: 'minimize', appId: 'aboutMe' });
        expect(minimized.windows.aboutMe.minimized).toBe(true);
        expect(minimized.windows.aboutMe.open).toBe(true);

        const restored = osReducer(minimized, { type: 'open', appId: 'aboutMe' });
        expect(restored.windows.aboutMe.minimized).toBe(false);

        const maximized = osReducer(restored, { type: 'toggleMaximize', appId: 'aboutMe' });
        expect(maximized.windows.aboutMe.maximized).toBe(true);

        const closed = osReducer(maximized, { type: 'close', appId: 'aboutMe' });
        expect(closed.windows.aboutMe).toMatchObject({
            open: false,
            minimized: false,
            maximized: false,
        });
    });

    it('moves the dragged window without touching the others', () => {
        const moved = osReducer(opened(), { type: 'move', appId: 'aboutMe', x: 120, y: 80 });
        expect(moved.windows.aboutMe).toMatchObject({ x: 120, y: 80 });
        expect(moved.windows.contact).toEqual(initialOsState.windows.contact);
    });

    it('changes wallpaper and tray toggles', () => {
        const next = osReducer(
            osReducer(osReducer(initialOsState, { type: 'setWallpaper', index: 2 }), { type: 'toggleWifi' }),
            { type: 'toggleMute' },
        );
        expect(next.wallpaper).toBe(2);
        expect(next.tray).toEqual({ wifi: false, mute: true });
    });
});
