import { useState } from 'react';

import { Icon } from '../../components/Icon';
import SocialLinks from '../../components/SocialLinks';
import type { AppDefinition, AppId } from '../../types/os';
import { usePortfolio } from '../../types/portfolio';

interface Props {
    apps: AppDefinition[];
    onOpenApp: (appId: AppId) => void;
    onLock: () => void;
}

export default function StartMenu({ apps, onOpenApp, onLock }: Props) {
    const user = usePortfolio();
    const [query, setQuery] = useState('');

    const filteredApps = apps.filter((app) => app.name.toLowerCase().includes(query.trim().toLowerCase()));

    return (
        <div className="os-window flex w-[min(92vw,540px)] flex-col overflow-hidden rounded-2xl text-white">
            <div className="p-5 pb-4">
                <div className="relative">
                    <Icon
                        name="search"
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/50"
                    />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search apps, portfolio, settings..."
                        className="w-full rounded-full border border-white/12 bg-black/30 py-2 pr-4 pl-10 text-sm text-white placeholder-white/45 outline-none transition focus:border-[#4f7cff]"
                    />
                </div>

                <div className="mt-5 flex items-center justify-between">
                    <p className="text-xs font-semibold tracking-wide text-white/75">Pinned</p>
                    <a
                        href="/admin"
                        className="rounded-md border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/80 transition hover:bg-white/12 hover:text-white"
                    >
                        Admin Panel ↗
                    </a>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {filteredApps.map((app) => (
                        <button
                            key={app.id}
                            type="button"
                            onClick={() => onOpenApp(app.id)}
                            className="flex flex-col items-center gap-2 rounded-xl p-3 text-center transition hover:bg-white/10 active:scale-95"
                        >
                            <img src={app.icon} alt="" className="h-9 w-9 object-contain drop-shadow-md" />
                            <span className="truncate text-xs font-medium text-white/90">{app.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-black/25 px-5 py-3">
                <div className="flex min-w-0 items-center gap-3">
                    <img
                        src={user.userImage}
                        alt={user.firstName}
                        className="h-9 w-9 shrink-0 rounded-full border border-white/25 bg-white/10 object-cover object-top"
                    />
                    <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-white">
                            {user.firstName} {user.lastName}
                        </p>
                        <div className="mt-1">
                            <SocialLinks iconClassName="h-4 w-4" />
                        </div>
                    </div>
                </div>

                <button
                    type="button"
                    aria-label="Lock"
                    title="Lock screen"
                    onClick={onLock}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white/80 transition hover:bg-white/12 hover:text-white"
                >
                    <Icon name="power" className="h-4.5 w-4.5" />
                </button>
            </div>
        </div>
    );
}
