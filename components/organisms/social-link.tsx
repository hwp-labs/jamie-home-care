import {
    type Icon,
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconBrandX,
} from "@tabler/icons-react";
import { APP } from "@/constants/APP";

const socials = [
  { name: "Facebook", href: APP.socials.fb, icon: IconBrandFacebook },
  { name: "Instagram", href: "https://instagram.com", icon: IconBrandInstagram },
  { name: "X", href: "https://x.com", icon: IconBrandX },
  { name: "LinkedIn", href: "https://linkedin.com", icon: IconBrandLinkedin },
  { name: "WhatsApp", href: APP.telWhatsApp, icon: IconBrandWhatsapp },
];

export function SocialLinks() {
  return (
    <ul className="flex-cx gap-4">
      {socials.map(({ name, href, icon: Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="flex-cc size-7 rounded-full bg-gray-200 text-gray-700 transition hover:bg-contrast hover:text-white"
          >
            <Icon size={16} />
          </a>
        </li>
      ))}
    </ul>
  );
}
