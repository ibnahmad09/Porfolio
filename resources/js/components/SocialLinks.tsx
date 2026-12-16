import githubIcon from '../assets/social/github.svg';
import instagramIcon from '../assets/social/instagram.svg';
import linkedinIcon from '../assets/social/linkedin.svg';
import { usePortfolio } from '../types/portfolio';

export default function SocialLinks({ iconClassName = 'h-5 w-5' }: { iconClassName?: string }) {
    const portfolio = usePortfolio();

    const socials = [
        portfolio.gitHub
            ? {
                  name: 'GitHub',
                  href: portfolio.gitHub.startsWith('http')
                      ? portfolio.gitHub
                      : `https://github.com/${portfolio.gitHub}`,
                  icon: githubIcon,
              }
            : null,
        portfolio.linkedIn
            ? {
                  name: 'LinkedIn',
                  href: portfolio.linkedIn.startsWith('http')
                      ? portfolio.linkedIn
                      : `https://www.linkedin.com/${portfolio.linkedIn}`,
                  icon: linkedinIcon,
              }
            : null,
        portfolio.instagram
            ? {
                  name: 'Instagram',
                  href: portfolio.instagram.startsWith('http')
                      ? portfolio.instagram
                      : `https://www.instagram.com/${portfolio.instagram.replace(/^@/, '')}`,
                  icon: instagramIcon,
              }
            : null,
    ].filter((item): item is { name: string; href: string; icon: string } => item !== null);

    if (socials.length === 0) {
        return null;
    }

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
