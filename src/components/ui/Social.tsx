import { Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { contact, whatsappUrl } from "@/data/contact";

/** Hanya menampilkan ikon yang tautannya sudah diisi. */
export function SocialIcons() {
  const items = [
    ["WhatsApp", whatsappUrl(), MessageCircle],
    ["Email", contact.email && `mailto:${contact.email}`, Mail],
    ["GitHub", contact.github, Github],
    ["LinkedIn", contact.linkedin, Linkedin],
    ["Instagram", contact.instagram, Instagram],
  ] as const;
  return (
    <ul className="flex gap-2">
      {items.filter(([, href]) => href).map(([label, href, Icon]) => (
        <li key={label}>
          <a href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
            className="glass hover-line grid size-11 place-items-center rounded-full"><Icon className="size-4" aria-hidden /></a>
        </li>
      ))}
    </ul>
  );
}
