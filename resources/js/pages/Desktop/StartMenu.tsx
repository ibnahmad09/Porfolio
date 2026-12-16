import { Icon } from '../../components/Icon';
import SocialLinks from '../../components/SocialLinks';
import { usePortfolio } from '../../types/portfolio';
import type { AppDefinition, AppId } from '../../types/os';

interface Props {
    apps: AppDefinition[];
    onOpenApp: (appId: AppId) => void;
    onLock: () => void;
}

export default function StartMenu({ apps, onOpenApp, onLock }: Props) {
    const user = usePortfolio();

    return (
        <div className="flex w-[min(92vw,560px)] overflow-hidden rounded-t-md border border-white/10 bg-[#202020]/90 text-white shadow-2xl backdrop-blur-xl">
            <div className="flex w-12 shrink-0 flex-col items-center justify-between bg-black/25 py-3">
                <Icon name="user" className="h-5 w-5 text-white/80" />
                <button
                    type="button"
                    aria-label="Lock"
                    title="Lock"
                    onClick={onLock}
                    className="flex h-9 w-9 items-center justify-center rounded-sm transition hover:bg-white/10"
                >
                    <Icon name="power" className="h-5 w-5" />
                </button>
            </div>

            <div className="min-w-0 flex-1 p-3">
                <p className="mb-2 px-2 text-xs font-medium tracking-wide text-white/60 uppercase">All apps</p>
                <div className="flex flex-col">
                    {apps.map((app) => (
                        <button
                            key={app.id}
                            type="button"
                            onClick={() => onOpenApp(app.id)}
                            className="flex items-center gap-3 rounded-sm px-2 py-2 text-left text-sm transition hover:bg-white/10"
                        >
                            <img src={app.icon} alt="" className="h-6 w-6 shrink-0 object-contain" />
                            <span className="truncate">{app.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="hidden w-52 shrink-0 flex-col items-center justify-center gap-3 border-l border-white/10 bg-white/5 p-4 sm:flex">
                <img
                    src={user.userImage}
                    alt={user.firstName}
                    className="h-16 w-16 rounded-full border border-white/30 bg-white/10 object-cover object-top"
                />
                <p className="text-sm">Hi, {user.firstName}</p>
                <SocialLinks iconClassName="h-5 w-5" />
            </div>
        </div>
    );
}
