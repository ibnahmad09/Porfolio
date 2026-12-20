import defaultAvatar from '../assets/base/default_avatar.svg';
import defaultResume from '../assets/CV Aditya Ahmad Mulyana.pdf';
import { staticPortfolio } from '../data/staticPortfolio';

export interface Position {
    id: number;
    positionName: string;
    startDate: string;
    endDate: string;
    isPresent: boolean;
    description: string;
}

export interface Experience {
    id: number;
    organization: string;
    organizationPicture: string | null;
    isCurrent: boolean;
    startDate: string;
    endDate: string | null;
    positions: Position[];
}

export interface Education {
    id: number;
    instituteName: string;
    degree: string;
    year: string;
}

export interface Project {
    id: number;
    projectName: string;
    description: string;
    madeWith: string[];
    link: string;
    image: string | null;
}

export interface SkillGroup {
    id: number;
    name: string;
    values: string[];
}

export interface PortfolioData {
    firstName: string;
    lastName: string;
    userImage: string | null;
    resume: string | null;
    email: string;
    linkedIn: string;
    gitHub: string;
    instagram: string;
    aboutMe: {
        intro: string;
        description: string;
        outro: string;
    };
    experiences: Experience[];
    education: Education[];
    projects: Project[];
    skills: SkillGroup[];
}

export interface ResolvedPortfolio extends Omit<PortfolioData, 'userImage' | 'resume'> {
    userImage: string;
    resume: string;
}

export function usePortfolio(): ResolvedPortfolio {
    return {
        ...staticPortfolio,
        userImage: staticPortfolio.userImage ?? defaultAvatar,
        resume: staticPortfolio.resume ?? defaultResume,
    };
}
