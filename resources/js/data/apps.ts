import aboutMeIcon from '../assets/apps/aboutMe.png';
import mailIcon from '../assets/apps/mail.png';
import settingsIcon from '../assets/apps/settings.svg';
import AboutMe from '../components/apps/AboutMe';
import ContactMe from '../components/apps/ContactMe';
import Settings from '../components/apps/Settings';
import type { AppDefinition } from '../types/os';

export const apps: AppDefinition[] = [
    {
        id: 'aboutMe',
        name: 'About Me',
        icon: aboutMeIcon,
        width: 960,
        height: 600,
        component: AboutMe,
    },
    {
        id: 'contact',
        name: 'Contact Me',
        icon: mailIcon,
        width: 560,
        height: 620,
        component: ContactMe,
    },
    {
        id: 'settings',
        name: 'Settings',
        icon: settingsIcon,
        width: 660,
        height: 520,
        component: Settings,
    },
];
