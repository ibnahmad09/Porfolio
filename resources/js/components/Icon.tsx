import type { ReactNode } from 'react';

export type IconName =
    | 'windows'
    | 'windows11'
    | 'search'
    | 'wifi'
    | 'wifiOff'
    | 'volume'
    | 'mute'
    | 'minimize'
    | 'maximize'
    | 'restore'
    | 'close'
    | 'power'
    | 'refresh'
    | 'chevronRight'
    | 'chevronLeft'
    | 'chevronUp'
    | 'mail'
    | 'check'
    | 'folder'
    | 'user'
    | 'lock'
    | 'grid'
    | 'list'
    | 'briefcase'
    | 'graduation'
    | 'sparkles'
    | 'fileText'
    | 'battery'
    | 'chat'
    | 'plus';

const paths: Record<IconName, ReactNode> = {
    windows: (
        <path
            fill="currentColor"
            stroke="none"
            d="M3 4.5 10.5 3.4v7.7H3V4.5Zm8.8-1.3L21 2v9.1h-9.2V3.2ZM3 12.2h7.5v7.7L3 18.8v-6.6Zm8.8 0H21V22l-9.2-1.3v-8.5Z"
        />
    ),
    windows11: (
        <>
            <rect x="3" y="3" width="8.2" height="8.2" rx="1.2" fill="#4cc2ff" stroke="none" />
            <rect x="12.8" y="3" width="8.2" height="8.2" rx="1.2" fill="#3b82f6" stroke="none" />
            <rect x="3" y="12.8" width="8.2" height="8.2" rx="1.2" fill="#2563eb" stroke="none" />
            <rect x="12.8" y="12.8" width="8.2" height="8.2" rx="1.2" fill="#1d4ed8" stroke="none" />
        </>
    ),
    search: (
        <>
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
        </>
    ),
    wifi: (
        <>
            <path d="M2.5 9a15 15 0 0 1 19 0" />
            <path d="M5.5 12.5a10.5 10.5 0 0 1 13 0" />
            <path d="M8.5 16a6 6 0 0 1 7 0" />
            <circle cx="12" cy="19.5" r="1" fill="currentColor" />
        </>
    ),
    wifiOff: (
        <>
            <path d="M2.5 9a15 15 0 0 1 6-3.4M12 4.5a15 15 0 0 1 9.5 4.5" />
            <path d="M5.5 12.5A10.5 10.5 0 0 1 12 10.2M18.5 12.5a10.5 10.5 0 0 0-2-1.5" />
            <path d="M9 16.2a5 5 0 0 1 5 .3" />
            <circle cx="12" cy="19.5" r="1" fill="currentColor" />
            <path d="m3 3 18 18" />
        </>
    ),
    volume: (
        <>
            <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z" />
            <path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
        </>
    ),
    mute: (
        <>
            <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z" />
            <path d="m16 9.5 5 5m0-5-5 5" />
        </>
    ),
    minimize: <path d="M6 12h12" />,
    maximize: (
        <>
            <path d="M15 4h5v5" />
            <path d="M9 20H4v-5" />
            <path d="m20 4-6 6" />
            <path d="m4 20 6-6" />
        </>
    ),
    restore: (
        <>
            <rect x="5" y="8.5" width="10.5" height="10.5" rx="1.2" />
            <path d="M8.5 8.5v-3h10v10h-3" />
        </>
    ),
    close: <path d="m6.5 6.5 11 11m0-11-11 11" />,
    power: (
        <>
            <path d="M12 3v8" />
            <path d="M7.5 6.5a7.5 7.5 0 1 0 9 0" />
        </>
    ),
    refresh: (
        <>
            <path d="M20 5v5h-5" />
            <path d="M19.2 10A8 8 0 1 0 20 14.5" />
        </>
    ),
    chevronRight: <path d="m9.5 6 6 6-6 6" />,
    chevronLeft: <path d="m14.5 6-6 6 6 6" />,
    chevronUp: <path d="m6 14.5 6-6 6 6" />,
    mail: (
        <>
            <rect x="3" y="5.5" width="18" height="13" rx="1.8" />
            <path d="m3.5 7 8.5 6 8.5-6" />
        </>
    ),
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    folder: (
        <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h5l2 2.5h8A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V6.5Z" />
    ),
    user: (
        <>
            <circle cx="12" cy="8" r="4" />
            <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
        </>
    ),
    lock: (
        <>
            <rect x="5" y="10.5" width="14" height="10" rx="1.5" />
            <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
        </>
    ),
    grid: (
        <>
            <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
            <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
            <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
            <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
        </>
    ),
    list: (
        <>
            <path d="M4 6.5h16" />
            <path d="M4 12h16" />
            <path d="M4 17.5h16" />
        </>
    ),
    briefcase: (
        <>
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2" />
        </>
    ),
    graduation: (
        <>
            <path d="m2.5 9.5 9.5-4.5 9.5 4.5L12 14 2.5 9.5Z" />
            <path d="M6.5 11.5v5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5" />
        </>
    ),
    sparkles: (
        <>
            <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
            <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        </>
    ),
    fileText: (
        <>
            <path d="M6 3.5h8l4 4v13A1.5 1.5 0 0 1 16.5 22h-10A1.5 1.5 0 0 1 5 20.5v-15A1.5 1.5 0 0 1 6 3.5Z" />
            <path d="M14 3.5V8h4" />
            <path d="M8.5 12h7" />
            <path d="M8.5 16h5" />
        </>
    ),
    battery: (
        <>
            <rect x="2.5" y="7.5" width="17" height="9" rx="1.8" />
            <path d="M21.5 10.5v3" />
            <rect x="5" y="10" width="10" height="4" rx="0.6" fill="currentColor" stroke="none" />
        </>
    ),
    chat: (
        <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-4.5 3.5V16H5.5A1.5 1.5 0 0 1 4 14.5v-9Z" />
    ),
    plus: (
        <>
            <path d="M12 5v14" />
            <path d="M5 12h14" />
        </>
    ),
};

export function Icon({ name, className = 'h-4 w-4' }: { name: IconName; className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            {paths[name]}
        </svg>
    );
}
