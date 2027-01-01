import { SiGithub, SiLinkedin, SiTelegram } from "react-icons/si";
import { Button } from "../ui/button";
import { config } from "@/data/config";

const LINKS = [
  { name: "Telegram", href: config.social.telegram, Icon: SiTelegram },
  { name: "GitHub", href: config.social.github, Icon: SiGithub },
  { name: "LinkedIn", href: config.social.linkedin, Icon: SiLinkedin },
];

const SocialMediaButtons = () => (
  <div className="z-10 flex">
    {LINKS.map(({ name, href, Icon }) => (
      <Button key={name} asChild variant="ghost" size="icon" className="size-11">
        <a href={href} target="_blank" rel="noopener" aria-label={name}>
          <Icon size={22} aria-hidden="true" />
        </a>
      </Button>
    ))}
  </div>
);

export default SocialMediaButtons;
