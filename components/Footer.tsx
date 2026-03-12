import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-[#EFFFFB]/5 bg-[#272727]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#272727]/50 overflow-hidden shadow-lg shadow-[#50D890]/10 transition-all duration-300 group-hover:shadow-[#50D890]/20 group-hover:scale-105 border border-[#EFFFFB]/10">
                <Image
                  src="/logo.png"
                  alt="Greenergy Logo"
                  width={40}
                  height={40}
                  className="object-cover h-full w-full"
                />
              </div>
              <span className="text-lg font-bold text-[#EFFFFB] tracking-tight">
                Green<span className="text-[#50D890]">ergy</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#EFFFFB]/50 leading-relaxed max-w-xs">
              Premium green energy products for a sustainable future. Powering
              homes and businesses since 2020.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold text-[#EFFFFB] uppercase tracking-wider mb-4">
              Shop
            </h4>
            <ul className="space-y-3">
              {[
                "Solar Panels",
                "Inverters",
                "Batteries",
                "Wind Turbines",
                "Accessories",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/products"
                    className="text-sm text-[#EFFFFB]/50 transition-colors hover:text-[#50D890]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-[#EFFFFB] uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {["About Us", "Careers", "Blog", "Press", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <span className="text-sm text-[#EFFFFB]/40 cursor-default">
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-[#EFFFFB] uppercase tracking-wider mb-4">
              Support
            </h4>
            <ul className="space-y-3">
              {[
                "Help Center",
                "Shipping Info",
                "Returns",
                "Warranty",
                "Installation Guide",
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm text-[#EFFFFB]/40 cursor-default">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#EFFFFB]/5 pt-8 sm:flex-row">
          <p className="text-sm text-[#EFFFFB]/40">
            &copy; {new Date().getFullYear()} Greenergy. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <span
                  key={item}
                  className="text-xs text-[#EFFFFB]/40 transition-colors hover:text-[#EFFFFB]/80 cursor-default"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
