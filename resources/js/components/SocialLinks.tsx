import githubIcon from '../assets/social/github.svg';
import linkedinIcon from '../assets/social/linkedin.svg';
import twitterIcon from '../assets/social/twitter.svg';
import { user } from '../data/user';

const socials = [
    { name: 'GitHub', href: `https://github.com/${user.gitHub}`, icon: githubIcon },
    { name: 'LinkedIn', href: `https://www.linkedin.com/${user.linkedIn}`, icon: linkedinIcon },
    { name: 'Twitter', href: `https://twitter.com/${user.twitter}`, icon: twitterIcon },
];

export default function SocialLinks({ iconClassName = 'h-5 w-5' }: { iconClassName?: string }) {
    return (
        <div className="flex items-center gap-3">
            {socials.map((social) => (
                <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="transition hover:scale-110"
                >
                    <img src={social.icon} alt="" className={iconClassName} />
                </a>
            ))}
        </div>
    );
}
