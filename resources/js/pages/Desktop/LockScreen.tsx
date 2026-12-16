import { useState, type FormEvent } from 'react';

import { Icon } from '../../components/Icon';
import SocialLinks from '../../components/SocialLinks';
import { usePortfolio } from '../../types/portfolio';
import { wallpapers } from '../../data/wallpapers';

export default function LockScreen({ wallpaper, onUnlock }: { wallpaper: number; onUnlock: () => void }) {
    const user = usePortfolio();
    const [pin, setPin] = useState('');

    function submit(event: FormEvent) {
        event.preventDefault();
        onUnlock();
    }

    return (
        <div
            className="relative h-dvh w-full overflow-hidden bg-cover bg-center font-os text-white select-none"
            style={{ backgroundImage: `url(${wallpapers[wallpaper].src})` }}
        >
            <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px]" />

            <form onSubmit={submit} className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6">
                <img
                    src={user.userImage}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="h-36 w-36 rounded-full border-2 border-white/40 bg-white/20 object-contain shadow-xl"
                />
                <h1 className="text-3xl font-light tracking-wide drop-shadow-md sm:text-4xl">
                    {user.firstName} {user.lastName}
                </h1>
                <div className="flex items-center gap-2">
                    <input
                        type="password"
                        value={pin}
                        onChange={(event) => setPin(event.target.value)}
                        placeholder="Enter Any Pin"
                        aria-label="Pin"
                        autoFocus
                        className="w-60 rounded-sm border border-white/40 bg-white/15 px-3 py-2 text-center text-white placeholder-white/70 outline-none backdrop-blur-md focus:border-white/80"
                    />
                    <button
                        type="submit"
                        className="rounded-sm border border-white/50 bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-md transition hover:bg-white/30"
                    >
                        Sign In
                    </button>
                </div>
            </form>

            <div className="absolute bottom-5 left-6">
                <SocialLinks iconClassName="h-7 w-7" />
            </div>

            <div className="absolute right-6 bottom-5 text-white/90">
                <Icon name="wifi" className="h-6 w-6" />
            </div>
        </div>
    );
}
