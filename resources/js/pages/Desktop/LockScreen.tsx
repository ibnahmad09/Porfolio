import { useEffect, useState, type FormEvent } from 'react';

import { Icon } from '../../components/Icon';
import SocialLinks from '../../components/SocialLinks';
import { wallpapers } from '../../data/wallpapers';
import { usePortfolio } from '../../types/portfolio';

export default function LockScreen({ wallpaper, onUnlock }: { wallpaper: number; onUnlock: () => void }) {
    const user = usePortfolio();
    const [pin, setPin] = useState('');
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        setNow(new Date());
        const timer = window.setInterval(() => setNow(new Date()), 15_000);
        return () => window.clearInterval(timer);
    }, []);

    function submit(event: FormEvent) {
        event.preventDefault();
        onUnlock();
    }

    const wall = wallpapers[wallpaper] ?? wallpapers[0];

    return (
        <div
            className="relative h-dvh w-full overflow-hidden bg-[#040818] bg-cover bg-center font-os text-white select-none"
            style={{ backgroundImage: `url(${wall.src})` }}
        >
            <div className="absolute inset-0 bg-[#040818]/40 backdrop-blur-[4px]" />

            <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-10">
                <div className="text-center drop-shadow-md">
                    <p className="text-5xl font-semibold tracking-tight sm:text-6xl">
                        {now ? now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white/80">
                        {now
                            ? now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })
                            : ''}
                    </p>
                </div>

                <form
                    onSubmit={submit}
                    className="os-window flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl px-7 py-8"
                >
                    <img
                        src={user.userImage}
                        alt={`${user.firstName} ${user.lastName}`}
                        className="h-28 w-28 rounded-full border-2 border-white/30 bg-white/10 object-cover object-top shadow-2xl"
                    />
                    <div className="text-center">
                        <h1 className="text-2xl font-semibold tracking-tight text-white">
                            {user.firstName} {user.lastName}
                        </h1>
                        {user.aboutMe.intro && (
                            <p className="mt-1 line-clamp-1 text-xs text-blue-200/85">{user.aboutMe.intro}</p>
                        )}
                    </div>

                    <div className="mt-1 flex w-full items-center gap-2">
                        <input
                            type="password"
                            value={pin}
                            onChange={(event) => setPin(event.target.value)}
                            placeholder="Enter Any Pin"
                            aria-label="Pin"
                            autoFocus
                            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 text-center text-sm text-white placeholder-white/55 outline-none transition focus:border-[#4f7cff]"
                        />
                        <button
                            type="submit"
                            className="shrink-0 rounded-xl bg-[#3b6bff] px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-600/30 transition hover:bg-[#4d7aff]"
                        >
                            Sign In
                        </button>
                    </div>
                </form>

                <div className="flex w-full items-center justify-between">
                    <SocialLinks iconClassName="h-6 w-6" />
                    <div className="flex items-center gap-3 text-white/85">
                        <Icon name="wifi" className="h-5 w-5" />
                        <Icon name="battery" className="h-5 w-5" />
                    </div>
                </div>
            </div>
        </div>
    );
}
