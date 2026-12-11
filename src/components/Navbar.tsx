import { socialLinks } from "@/components/hero/contact";
import { Component } from "@/components/ui/sterling-gate-kinetic-navigation";

const navItems = [
  { label: "About", href: "#about", number: "01" },
  { label: "Skills", href: "#skills", number: "02" },
  { label: "Work", href: "#work", number: "03" },
  { label: "Philosophy", href: "#philosophy", number: "04" },
  { label: "CV", href: "#cv", number: "05" },
  { label: "Contact", href: "#contact", number: "06" },
];

const socials = socialLinks.map(({ label, href, icon: Icon }) => ({ label, href, icon: <Icon /> }));

export default function Navbar() {
  return <Component links={navItems} contactLinks={socials} />;
}
