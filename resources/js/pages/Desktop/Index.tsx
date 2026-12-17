import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';

import { apps } from '../../data/apps';
import { wallpapers } from '../../data/wallpapers';
import type { AppId } from '../../types/os';
import DesktopMenu from './DesktopMenu';
import DesktopWidgets from './DesktopWidgets';
import LockScreen from './LockScreen';
import StartMenu from './StartMenu';
import Taskbar from './Taskbar';
import { useDesktop } from './useDesktop';
import Window from './Window';

export default function Index() {
    const [state, dispatch] = useDesktop();
    const [now, setNow] = useState<Date | null>(null);
    const [startOpen, setStartOpen] = useState(false);
    const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
    const desktopRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setNow(new Date());
        const timer = window.setInterval(() => setNow(new Date()), 15_000);
        return () => window.clearInterval(timer);
    }, []);

    const topAppId = useMemo<AppId | null>(() => {
        const visible = apps.filter((app) => {
            const window = state.windows[app.id];
            return window.open && !window.minimized;
        });
        if (visible.length === 0) {
            return null;
        }
        return visible.reduce((top, app) => (state.windows[app.id].z > state.windows[top.id].z ? app : top)).id;
    }, [state.windows]);

    const openApp = useCallback(
        (appId: AppId) => {
            dispatch({ type: 'open', appId });
            setStartOpen(false);
            setMenu(null);
        },
        [dispatch],
    );

    function handleTaskbarClick(appId: AppId) {
        const window = state.windows[appId];
        if (window.open && topAppId === appId && !window.minimized) {
            dispatch({ type: 'minimize', appId });
        } else {
            dispatch({ type: 'open', appId });
        }
    }

    function handleDesktopContextMenu(event: MouseEvent<HTMLDivElement>) {
        event.preventDefault();
        const rect = desktopRef.current?.getBoundingClientRect();
        if (!rect) {
            return;
        }
        setStartOpen(false);
        setMenu({
            x: Math.min(event.clientX - rect.left, rect.width - 216),
            y: Math.min(event.clientY - rect.top, rect.height - 140),
        });
    }

    if (state.phase === 'locked') {
        return <LockScreen wallpaper={state.wallpaper} onUnlock={() => dispatch({ type: 'unlock' })} />;
    }

    const visibleWindows = apps
        .filter((app) => {
            const window = state.windows[app.id];
            return window.open && !window.minimized;
        })
        .sort((a, b) => state.windows[a.id].z - state.windows[b.id].z);

    const wall = wallpapers[state.wallpaper] ?? wallpapers[0];

    return (
        <div
            className="relative h-dvh w-full overflow-hidden bg-[#040818] bg-cover bg-center font-os select-none"
            style={{ backgroundImage: `url(${wall.src})` }}
        >
            <div
                ref={desktopRef}
                onContextMenu={handleDesktopContextMenu}
                onClick={() => {
                    setStartOpen(false);
                    setMenu(null);
                }}
                className="absolute inset-x-0 top-0 bottom-16 overflow-hidden"
            >
                <div className="flex w-24 flex-col gap-1.5 p-3">
                    {apps.map((app) => (
                        <button
                            key={app.id}
                            type="button"
                            onClick={(event) => {
                                event.stopPropagation();
                                openApp(app.id);
                            }}
                            className="flex flex-col items-center gap-1.5 rounded-xl p-2 text-white transition hover:bg-white/12 focus:bg-white/18 focus:outline-none"
                        >
                            <img src={app.icon} alt="" className="h-10 w-10 object-contain drop-shadow-lg" />
                            <span className="text-center text-[11px] font-medium leading-tight drop-shadow-md">
                                {app.name}
                            </span>
                        </button>
                    ))}
                </div>

                <DesktopWidgets />

                {visibleWindows.map((app) => (
                    <Window
                        key={app.id}
                        app={app}
                        state={state.windows[app.id]}
                        onFocus={() => dispatch({ type: 'focus', appId: app.id })}
                        onMove={(x, y) => dispatch({ type: 'move', appId: app.id, x, y })}
                        onMinimize={() => dispatch({ type: 'minimize', appId: app.id })}
                        onToggleMaximize={() => dispatch({ type: 'toggleMaximize', appId: app.id })}
                        onClose={() => dispatch({ type: 'close', appId: app.id })}
                    >
                        <app.component state={state} dispatch={dispatch} />
                    </Window>
                ))}

                {startOpen && (
                    <div
                        className="absolute bottom-2 left-1/2 z-50 -translate-x-1/2"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <StartMenu
                            apps={apps}
                            onOpenApp={openApp}
                            onLock={() => {
                                setStartOpen(false);
                                dispatch({ type: 'lock' });
                            }}
                        />
                    </div>
                )}

                {menu && (
                    <DesktopMenu
                        x={menu.x}
                        y={menu.y}
                        onClose={() => setMenu(null)}
                        onContact={() => openApp('contact')}
                    />
                )}
            </div>

            <Taskbar
                apps={apps}
                state={state}
                topAppId={topAppId}
                now={now}
                onStart={() => {
                    setMenu(null);
                    setStartOpen((open) => !open);
                }}
                onAppClick={handleTaskbarClick}
                dispatch={dispatch}
            />
        </div>
    );
}
