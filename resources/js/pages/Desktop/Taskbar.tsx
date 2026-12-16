import type { Dispatch } from 'react';

import { Icon } from '../../components/Icon';
import type { AppDefinition, AppId, OsAction, OsState } from '../../types/os';

interface Props {
    apps: AppDefinition[];
    state: OsState;
    topAppId: AppId | null;
    now: Date | null;
    onStart: () => void;
    onAppClick: (appId: AppId) => void;
    dispatch: Dispatch<OsAction>;
}

const timeFormat: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit' };
const dateFormat: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit', year: 'numeric' };

export default function Taskbar({ apps, state, topAppId, now, onStart, onAppClick, dispatch }: Props) {
    const openApps = apps.filter((app) => state.windows[app.id].open);

    return (
        <div className="os-blur absolute inset-x-0 bottom-0 z-50 flex h-12 items-center justify-between text-white">
            <div className="flex h-full items-center">
                <button
                    type="button"
                    aria-label="Start"
                    onClick={onStart}
                    className="flex h-full w-12 items-center justify-center transition hover:bg-white/10"
                >
                    <Icon name="windows" className="h-4.5 w-4.5" />
                </button>
                <div className="mx-1 h-6 w-px bg-white/15" />
                {openApps.map((app) => {
                    const window = state.windows[app.id];
                    const active = topAppId === app.id && !window.minimized;
                    return (
                        <button
                            key={app.id}
                            type="button"
                            onClick={() => onAppClick(app.id)}
                            className={[
                                'flex h-full max-w-44 items-center gap-2 border-b-2 px-3 text-xs transition hover:bg-white/10',
                                active ? 'border-[#4cc2ff] bg-white/10' : 'border-transparent',
                                window.minimized ? 'opacity-60' : '',
                            ].join(' ')}
                        >
                            <img src={app.icon} alt="" className="h-5 w-5 shrink-0 object-contain" />
                            <span className="hidden truncate sm:inline">{app.name}</span>
                        </button>
                    );
                })}
            </div>

            <div className="flex h-full items-center">
                <button
                    type="button"
                    aria-label={state.tray.wifi ? 'Wifi connected' : 'Wifi disabled'}
                    title={state.tray.wifi ? 'Wifi connected' : 'Wifi disabled'}
                    onClick={() => dispatch({ type: 'toggleWifi' })}
                    className="flex h-full w-10 items-center justify-center transition hover:bg-white/10"
                >
                    <Icon name={state.tray.wifi ? 'wifi' : 'wifiOff'} className="h-4 w-4" />
                </button>
                <button
                    type="button"
                    aria-label={state.tray.mute ? 'Muted' : 'Volume'}
                    title={state.tray.mute ? 'Muted' : 'Volume'}
                    onClick={() => dispatch({ type: 'toggleMute' })}
                    className="flex h-full w-10 items-center justify-center transition hover:bg-white/10"
                >
                    <Icon name={state.tray.mute ? 'mute' : 'volume'} className="h-4 w-4" />
                </button>
                <div className="flex h-full flex-col items-end justify-center px-3 text-right text-[11px] leading-tight">
                    <span className="font-medium">{now ? now.toLocaleTimeString([], timeFormat) : ''}</span>
                    <span className="text-white/80">{now ? now.toLocaleDateString([], dateFormat) : ''}</span>
                </div>
            </div>
        </div>
    );
}
