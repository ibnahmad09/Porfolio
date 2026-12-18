import type { Dispatch } from 'react';

import { Win11AssetIcon } from '../../components/AuthenticIcons';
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

export default function Taskbar({ apps, state, topAppId, now, onStart, onAppClick, dispatch }: Props) {
    return (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex h-16 items-center justify-between px-3 pb-2 text-white sm:px-5">
            <div className="pointer-events-auto flex items-center gap-1.5">
                <button
                    type="button"
                    aria-label="Start"
                    title="Start"
                    onClick={onStart}
                    className="flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-white/12 active:scale-95"
                >
                    <Win11AssetIcon name="windows11" className="h-5 w-5" />
                </button>
                <button
                    type="button"
                    aria-label="Search"
                    title="Search"
                    onClick={onStart}
                    className="hidden h-10 w-10 items-center justify-center rounded-xl text-white/85 transition hover:bg-white/12 sm:flex"
                >
                    <Icon name="search" className="h-4.5 w-4.5" />
                </button>
                <button
                    type="button"
                    aria-label="Open Portfolio"
                    title="Portfolio"
                    onClick={() => onAppClick('aboutMe')}
                    className="hidden h-9 w-9 items-center justify-center rounded-xl bg-[#3b6bff]/90 text-white shadow-lg shadow-blue-600/30 transition hover:bg-[#4d7aff] sm:flex"
                >
                    <Icon name="user" className="h-4 w-4" />
                </button>
            </div>

            <div className="os-blur pointer-events-auto flex items-center gap-1.5 rounded-2xl px-2.5 py-1.5">
                {apps.map((app) => {
                    const win = state.windows[app.id];
                    const active = topAppId === app.id && win.open && !win.minimized;
                    return (
                        <button
                            key={app.id}
                            type="button"
                            title={app.name}
                            aria-label={app.name}
                            onClick={() => onAppClick(app.id)}
                            className={[
                                'group relative flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-white/12 active:scale-95',
                                active ? 'bg-white/14' : '',
                            ].join(' ')}
                        >
                            <img
                                src={app.icon}
                                alt=""
                                className="h-6 w-6 object-contain transition duration-150 group-hover:-translate-y-0.5"
                            />
                            {win.open && (
                                <span
                                    className={[
                                        'absolute bottom-0.5 h-0.5 rounded-full transition-all',
                                        active ? 'w-4 bg-[#60a5fa]' : 'w-1.5 bg-white/55',
                                    ].join(' ')}
                                />
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="pointer-events-auto flex items-center gap-0.5 rounded-xl px-1.5 py-1 text-white/90">
                <span className="hidden h-8 w-7 items-center justify-center rounded-lg text-white/70 sm:flex">
                    <Icon name="chevronUp" className="h-3.5 w-3.5" />
                </span>
                <button
                    type="button"
                    aria-label={state.tray.wifi ? 'Wifi connected' : 'Wifi disabled'}
                    title={state.tray.wifi ? 'Wifi connected' : 'Wifi disabled'}
                    onClick={() => dispatch({ type: 'toggleWifi' })}
                    className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-white/12"
                >
                    <Icon name={state.tray.wifi ? 'wifi' : 'wifiOff'} className="h-4 w-4" />
                </button>
                <span className="hidden h-8 w-8 items-center justify-center text-white/85 md:flex" title="Battery">
                    <Icon name="battery" className="h-4 w-4" />
                </span>
                <button
                    type="button"
                    aria-label={state.tray.mute ? 'Muted' : 'Volume'}
                    title={state.tray.mute ? 'Muted' : 'Volume'}
                    onClick={() => dispatch({ type: 'toggleMute' })}
                    className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-white/12"
                >
                    <Icon name={state.tray.mute ? 'mute' : 'volume'} className="h-4 w-4" />
                </button>
                <div className="px-2 text-right text-xs font-medium tracking-tight">
                    {now ? now.toLocaleTimeString([], timeFormat) : ''}
                </div>
                <button
                    type="button"
                    aria-label="Contact Me"
                    title="Contact Me"
                    onClick={() => onAppClick('contact')}
                    className="hidden h-8 w-8 items-center justify-center rounded-lg text-white/85 transition hover:bg-white/12 sm:flex"
                >
                    <Icon name="chat" className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}
