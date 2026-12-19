import assistIdLogo from '../assets/data/assist-id.ico';
import freelanceLogo from '../assets/data/Freelance.png';
import canvaIcon from '../assets/icons/tech/canva.svg';
import capcutIcon from '../assets/icons/tech/capcut.svg';
import chatgptIcon from '../assets/icons/tech/chatgpt.svg';
import claudeIcon from '../assets/icons/tech/claude.svg';
import css3Icon from '../assets/icons/tech/css3.svg';
import drawioIcon from '../assets/icons/tech/drawio.svg';
import figmaIcon from '../assets/icons/tech/figma.svg';
import gitIcon from '../assets/icons/tech/git.svg';
import gmailIcon from '../assets/icons/tech/gmail.svg';
import googleDriveIcon from '../assets/icons/tech/google-drive.svg';
import googleMeetIcon from '../assets/icons/tech/google-meet.svg';
import googleIcon from '../assets/icons/tech/google.svg';
import html5Icon from '../assets/icons/tech/html5.svg';
import javascriptIcon from '../assets/icons/tech/javascript.svg';
import laravelIcon from '../assets/icons/tech/laravel.svg';
import microsoft365Icon from '../assets/icons/tech/microsoft365.svg';
import nextjsIcon from '../assets/icons/tech/nextjs.svg';
import nodejsIcon from '../assets/icons/tech/nodejs.svg';
import phpIcon from '../assets/icons/tech/php.svg';
import reactIcon from '../assets/icons/tech/react.svg';
import tailwindcssIcon from '../assets/icons/tech/tailwindcss.svg';
import typescriptIcon from '../assets/icons/tech/typescript.svg';
import wordpressIcon from '../assets/icons/tech/wordpress.svg';
import win11Apps from '../assets/icons/win11/apps.svg';
import win11Briefcase from '../assets/icons/win11/briefcase.svg';
import win11Building from '../assets/icons/win11/building.svg';
import win11Calendar from '../assets/icons/win11/calendar.svg';
import win11Chart from '../assets/icons/win11/chart.svg';
import win11Code from '../assets/icons/win11/code.svg';
import win11Design from '../assets/icons/win11/design.svg';
import win11Document from '../assets/icons/win11/document.svg';
import win11Education from '../assets/icons/win11/education.svg';
import win11Folder from '../assets/icons/win11/folder.svg';
import win11Location from '../assets/icons/win11/location.svg';
import win11Mail from '../assets/icons/win11/mail.svg';
import win11Person from '../assets/icons/win11/person.svg';
import win11Settings from '../assets/icons/win11/settings.svg';
import win11Sparkle from '../assets/icons/win11/sparkle.svg';
import win11Trophy from '../assets/icons/win11/trophy.svg';
import win11Logo from '../assets/icons/win11/windows11.svg';

export type Win11AssetName =
    | 'folder'
    | 'briefcase'
    | 'apps'
    | 'education'
    | 'building'
    | 'calendar'
    | 'person'
    | 'location'
    | 'code'
    | 'design'
    | 'sparkle'
    | 'mail'
    | 'settings'
    | 'document'
    | 'trophy'
    | 'chart'
    | 'windows11';

const win11Assets: Record<Win11AssetName, string> = {
    folder: win11Folder,
    briefcase: win11Briefcase,
    apps: win11Apps,
    education: win11Education,
    building: win11Building,
    calendar: win11Calendar,
    person: win11Person,
    location: win11Location,
    code: win11Code,
    design: win11Design,
    sparkle: win11Sparkle,
    mail: win11Mail,
    settings: win11Settings,
    document: win11Document,
    trophy: win11Trophy,
    chart: win11Chart,
    windows11: win11Logo,
};

export function Win11AssetIcon({
    name,
    className = 'h-8 w-8',
    alt = '',
}: {
    name: Win11AssetName;
    className?: string;
    alt?: string;
}) {
    return (
        <img
            src={win11Assets[name]}
            alt={alt}
            aria-hidden={alt === ''}
            draggable={false}
            className={`object-contain select-none ${className}`}
        />
    );
}

interface TechIconConfig {
    src: string;
    wrapperClass?: string;
    imgClass?: string;
}

const techMap: Record<string, TechIconConfig> = {
    'next.js': { src: nextjsIcon, wrapperClass: 'rounded-full bg-white p-0.5' },
    nextjs: { src: nextjsIcon, wrapperClass: 'rounded-full bg-white p-0.5' },
    javascript: { src: javascriptIcon, wrapperClass: 'rounded-lg overflow-hidden' },
    js: { src: javascriptIcon, wrapperClass: 'rounded-lg overflow-hidden' },
    node: { src: nodejsIcon },
    'node.js': { src: nodejsIcon },
    laravel: { src: laravelIcon },
    php: { src: phpIcon },
    react: { src: reactIcon },
    'react.js': { src: reactIcon },
    typescript: { src: typescriptIcon, wrapperClass: 'rounded-lg overflow-hidden' },
    ts: { src: typescriptIcon, wrapperClass: 'rounded-lg overflow-hidden' },
    html: { src: html5Icon },
    html5: { src: html5Icon },
    css: { src: css3Icon },
    css3: { src: css3Icon },
    tailwind: { src: tailwindcssIcon },
    'tailwind css': { src: tailwindcssIcon },
    git: { src: gitIcon },
    wordpress: { src: wordpressIcon, wrapperClass: 'rounded-xl overflow-hidden' },
    wodpress: { src: wordpressIcon, wrapperClass: 'rounded-xl overflow-hidden' },
    canva: { src: canvaIcon },
    'canva ai': { src: canvaIcon },
    figma: { src: figmaIcon },
    capcut: { src: capcutIcon, wrapperClass: 'rounded-xl bg-zinc-950 p-1.5 border border-white/15' },
    'capcut ai': { src: capcutIcon, wrapperClass: 'rounded-xl bg-zinc-950 p-1.5 border border-white/15' },
    chatgpt: {
        src: chatgptIcon,
        wrapperClass: 'rounded-xl bg-[#10a37f] p-1.5',
        imgClass: 'brightness-0 invert',
    },
    'claude ai': { src: claudeIcon },
    claude: { src: claudeIcon },
    opencode: { src: win11Code, wrapperClass: 'rounded-xl bg-slate-900/90 p-1 border border-white/15' },
    antigravity: { src: googleIcon, wrapperClass: 'rounded-xl bg-white p-1.5' },
    'microsoft 365': { src: microsoft365Icon, wrapperClass: 'rounded-xl bg-white/95 p-1.5' },
    microsoft365: { src: microsoft365Icon, wrapperClass: 'rounded-xl bg-white/95 p-1.5' },
    'office 365': { src: microsoft365Icon, wrapperClass: 'rounded-xl bg-white/95 p-1.5' },
    'ms office': { src: microsoft365Icon, wrapperClass: 'rounded-xl bg-white/95 p-1.5' },
    'google workspace': { src: googleIcon, wrapperClass: 'rounded-xl bg-white p-1.5' },
    'google meet/zoom': { src: googleMeetIcon, wrapperClass: 'rounded-xl bg-white p-1.5' },
    'google meet': { src: googleMeetIcon, wrapperClass: 'rounded-xl bg-white p-1.5' },
    zoom: { src: googleMeetIcon, wrapperClass: 'rounded-xl bg-white p-1.5' },
    'draw.io': { src: drawioIcon, wrapperClass: 'rounded-xl overflow-hidden' },
    drawio: { src: drawioIcon, wrapperClass: 'rounded-xl overflow-hidden' },
    'diagrams.net': { src: drawioIcon, wrapperClass: 'rounded-xl overflow-hidden' },
    'google drive': { src: googleDriveIcon, wrapperClass: 'rounded-xl bg-white p-1.5' },
    gdrive: { src: googleDriveIcon, wrapperClass: 'rounded-xl bg-white p-1.5' },
    gmail: { src: gmailIcon, wrapperClass: 'rounded-xl bg-white p-1.5' },
};

export function TechBrandIcon({ name, className = 'h-9 w-9' }: { name: string; className?: string }) {
    const key = name.trim().toLowerCase().replace(/\.+$/, '');
    const config = techMap[key];

    if (config) {
        return (
            <span
                className={`inline-flex shrink-0 items-center justify-center ${config.wrapperClass ?? ''} ${className}`}
            >
                <img
                    src={config.src}
                    alt={name}
                    draggable={false}
                    className={`h-full w-full object-contain select-none ${config.imgClass ?? ''}`}
                />
            </span>
        );
    }

    return (
        <span
            className={`inline-flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-xs font-bold text-blue-200 ${className}`}
        >
            {name.slice(0, 2).toUpperCase()}
        </span>
    );
}

export function getCompanyLogoSrc(organization: string, uploadedPicture: string | null): string | null {
    if (uploadedPicture) {
        return uploadedPicture;
    }
    const lower = organization.trim().toLowerCase();
    if (lower.includes('assist')) {
        return assistIdLogo;
    }
    if (lower.includes('freelance')) {
        return freelanceLogo;
    }
    return null;
}

export function CompanyLogo({
    organization,
    uploadedPicture,
    className = 'h-12 w-12',
}: {
    organization: string;
    uploadedPicture: string | null;
    className?: string;
}) {
    const src = getCompanyLogoSrc(organization, uploadedPicture);

    if (src) {
        return (
            <span
                className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/95 p-1.5 shadow-sm ${className}`}
            >
                <img
                    src={src}
                    alt={organization}
                    draggable={false}
                    className="h-full w-full object-contain select-none"
                />
            </span>
        );
    }

    return (
        <span
            className={`inline-flex shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-gradient-to-br from-[#38bdf8] via-[#2563eb] to-[#1d4ed8] text-sm font-bold text-white shadow-md ${className}`}
        >
            {organization.slice(0, 2).toUpperCase()}
        </span>
    );
}
