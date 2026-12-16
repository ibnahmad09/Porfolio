import { Icon } from '../../components/Icon';
import { user } from '../../data/user';

interface Props {
    x: number;
    y: number;
    onContact: () => void;
    onClose: () => void;
}

const itemClass =
    'flex w-full items-center gap-2 rounded-sm px-3 py-1.5 text-left text-sm text-white transition hover:bg-white/10';

export default function DesktopMenu({ x, y, onContact, onClose }: Props) {
    return (
        <div
            role="menu"
            style={{ left: x, top: y }}
            onClick={(event) => event.stopPropagation()}
            className="absolute z-50 w-48 rounded-md border border-white/10 bg-[#2b2b2b]/95 py-1 text-white shadow-xl backdrop-blur"
        >
            <button
                type="button"
                className={itemClass}
                onClick={() => {
                    onClose();
                    window.location.reload();
                }}
            >
                <Icon name="refresh" className="h-4 w-4" />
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
                <Icon name="mail" className="h-4 w-4" />
                Contact me
            </button>
            <a
                href={`https://github.com/${user.gitHub}`}
                target="_blank"
                rel="noreferrer"
                className={itemClass}
                onClick={onClose}
            >
                <Icon name="folder" className="h-4 w-4" />
                GitHub
            </a>
        </div>
    );
}
