import aboutMeIcon from '../assets/icons/win11/folder.svg';
import mailIcon from '../assets/icons/win11/mail.svg';
import settingsIcon from '../assets/icons/win11/settings.svg';
import AboutMe from '../components/apps/AboutMe';
import ContactMe from '../components/apps/ContactMe';
import Settings from '../components/apps/Settings';
import type { AppDefinition } from '../types/os';

export const apps: AppDefinition[] = [
    {
        id: 'aboutMe',
        name: 'Tentang Saya',
        icon: aboutMeIcon,
        width: 960,
        height: 600,
        component: AboutMe,
    },
    {
        id: 'contact',
        name: 'Hubungi Saya',
        icon: mailIcon,
        width: 560,
        height: 620,
        component: ContactMe,
    },
    {
        id: 'settings',
        name: 'Pengaturan',
        icon: settingsIcon,
        width: 660,
        height: 520,
        component: Settings,
    },
];
