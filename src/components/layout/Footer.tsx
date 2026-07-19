import Link from "next/link";
import STContainer from "@/components/shared/STContainer";
import STLogo from "@/components/shared/STLogo";

const footerLinks = [
  {
    title: "Services",
    links: [
      { label: "Apartments", href: "/apartments" },
      { label: "Cars", href: "/cars" },
      { label: "Camps", href: "/camps" },
      { label: "Events", href: "/events" },
      { label: "Transport", href: "/transport" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <STContainer className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <STLogo className="text-xl" />
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              The reference tourism platform for Southern Morocco. Discover,
              book, and share authentic local experiences.
            </p>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold">{section.title}</h3>
              <ul className="mt-3 space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Sahara Touch. All rights reserved.
        </div>
      </STContainer>
    </footer>
  );
}
