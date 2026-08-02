import Link from "next/link";
import STLogo from "@/components/shared/STLogo";

const company = [
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Contact",
    href: "/contact",
  },
  {
    title: "Partners",
    href: "/partner",
  },
  {
    title: "Careers",
    href: "/careers",
  },
];

const services = [
  {
    title: "Luxury Stays",
    href: "/apartments",
  },
  {
    title: "Cars",
    href: "/cars",
  },
  {
    title: "Experiences",
    href: "/experiences",
  },
  {
    title: "Transfers",
    href: "/transport",
  },
];

const legal = [
  {
    title: "Privacy Policy",
    href: "/privacy",
  },
  {
    title: "Terms of Service",
    href: "/terms",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#ECE4D8] bg-[#111111] text-white">

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-16 lg:grid-cols-4">

          <div>

            <STLogo />

            <p className="mt-6 max-w-sm leading-8 text-gray-400">
              Sahara Touch is the premium platform for
              discovering luxury stays, premium cars,
              unforgettable experiences and exclusive
              travel services across Southern Morocco.
            </p>

          </div>

          <div>

            <h3 className="mb-6 text-lg font-bold">
              Company
            </h3>

            <div className="flex flex-col gap-4">

              {company.map((item) => (

                <Link
                  key={item.title}
                  href={item.href}
                  className="text-gray-400 transition hover:text-white"
                >
                  {item.title}
                </Link>

              ))}

            </div>

          </div>

          <div>

            <h3 className="mb-6 text-lg font-bold">
              Services
            </h3>

            <div className="flex flex-col gap-4">

              {services.map((item) => (

                <Link
                  key={item.title}
                  href={item.href}
                  className="text-gray-400 transition hover:text-white"
                >
                  {item.title}
                </Link>

              ))}

            </div>

          </div>

          <div>

            <h3 className="mb-6 text-lg font-bold">
              Legal
            </h3>

            <div className="flex flex-col gap-4">

              {legal.map((item) => (

                <Link
                  key={item.title}
                  href={item.href}
                  className="text-gray-400 transition hover:text-white"
                >
                  {item.title}
                </Link>

              ))}

            </div>

          </div>

        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-gray-500 md:flex-row">

          <p>
            © 2026 Sahara Touch. All rights reserved.
          </p>

          <p>
            Crafted with ❤️ in Morocco
          </p>

        </div>

      </div>

    </footer>
  );
}