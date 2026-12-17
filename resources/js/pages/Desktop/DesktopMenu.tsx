import { Icon } from '../../components/Icon';
import { usePortfolio } from '../../types/portfolio';

interface Props {
    x: number;
    y: number;
    onContact: () => void;
    onClose: () => void;
}

const itemClass =
    'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-white/90 transition hover:bg-white/12 hover:text-white';

export default function DesktopMenu({ x, y, onContact, onClose }: Props) {
    const user = usePortfolio();

    return (
        <div
            role="menu"
            style={{ left: x, top: y }}
            onClick={(event) => event.stopPropagation()}
            className="os-blur absolute z-50 w-52 rounded-xl p-1.5 text-white"
        >
            <button
                type="button"
                className={itemClass}
                onClick={() => {
                    onClose();
                    window.location.reload();
                }}
            >
                <Icon name="refresh" className="h-4 w-4 text-blue-300" />
                Refresh
            </button>
            <button
                type="button"
                className={itemClass}
                onClick={() => {
                    onClose();
                    onContact();
                }}
            >
                <Icon name="mail" className="h-4 w-4 text-blue-300" />
                Contact me
            </button>
            {user.gitHub && (
                <a
                    href={user.gitHub.startsWith('http') ? user.gitHub : `https://github.com/${user.gitHub}`}
                    target="_blank"
                    rel="noreferrer"
                    className={itemClass}
                    onClick={onClose}
                >
                    <Icon name="folder" className="h-4 w-4 text-amber-300" />
                    GitHub
                </a>
            )}
        </div>
    );
}
