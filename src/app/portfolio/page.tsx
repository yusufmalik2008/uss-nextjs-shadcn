// src/app/portfolio/page.tsx
import Link from "next/link";

export const metadata = {
  title: "Portfolio - PT. Utama Sinergi Sejati",
  description: "Explore our successful industrial automation and integration projects across Indonesia.",
};

const projects = [
  {
    title: "Sliding Door System",
    client: "PT Sanghiang Perkasa",
    desc: "Implemented a high-speed, automated sliding door solution to streamline logistics and enhance security at their main production facility.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAdhq-wT_F7GVGgnaN1AMy9w9qfOSL29Q5WijbD7InZ-YRNX9pfHD5y8H-04PGjoK4K8eqibvQWdrMaGjjZCmvXVaIzbYYijNYRJwJQH9XNGcCoDVtw0CobGmLE8axtN2G4nVB3K9MrGEftIiE-o0WoxYryF3_aSMhVT-sB8R3H7RJM4d8ufTL9XtKRXjbtdVCgKpnKeJn6Pf2hZV3IeiHqBznUT--4h_oajZTSHHfkGi1oH7aNjFhmLE6DhS4aslRFjIS0D_CCgyn",
  },
  {
    title: "One Gate System",
    client: "PT Kalbe Farma",
    desc: "Developed a comprehensive one-gate access control system, integrating vehicle and personnel tracking to bolster security and monitor all site movements.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8l6ipCBqtbCmM8ubnmiZOb3vCJmTqCkDKp-gjXnYkrJY5r6KUrOUm_kmUKU6ZVVP3aFR03H_WLW0tpL9ShQkUqMxX1F2pOLPoznuOmAnax5xZdbqiOH9dYjpMzrPYXy2n_64dmAikVsRLhCXrUmSLt7k_22UHdKna6YXWpNSbrbWPX-mIW1YZec3dqn24R0kW1RL9HURSJV9YNylHDf-dVFIQkio2uTdsEcLVni4lgUURqC0KoqXUUhsfEdwIel_saASIk-HbTsqM",
  },
  {
    title: "Andon System",
    client: "PT Indofood CBP",
    desc: "Deployed a state-of-the-art Andon system on their primary assembly line, providing real-time production status and alerts to minimize downtime.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxBp377vrnBqaUZ0g19_p52PBLB9VrfV0ymXc0Nl_WX_7d8r-W98BHxWeexEZL6qjcrdIsaMKmIVMt-NF0mPGINbHQ78L7Rce_HxOJl_Uk5bRshHVjwxW5YFh-J7YQPW8dkS4CS3WGyatmideZ3MvtWY4GPygFbJYzI6-PEn8q_mXwh4KNuT5EXGAsq4Vdf4zPY0R1Az7qkBCfY5SQha2KY6dX1kP6Mp5_74fbZXgIOw_ccDHLhmqKc5QYeoC7nINeKSXh4BTihZ-H",
  },
  {
    title: "Fleet Management System",
    client: "PT Sari Roti",
    desc: "Engineered a robust fleet management system with GPS tracking and route optimization, reducing fuel consumption across their distribution network.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDisZ1ObxjQLNCXJ1EEvDZfCrWyYHqqsCJ-8BRI6UEyxtClNrCRvVaDos68G_CFYSXMqPNeu8iyKyT6L1Dnklz-Wh5cb0msQWMugjqV-GemhLSOWDQpKOBmlHnq5LOaYgLqRCkSJNZ7Utfxck2L75tVqu3Q4TRYICRkVHncDmXhPno8iXLbktvOVTHklWB9YfiVJO8UoUaIJX46iwhkC6FzqNsSDU83PmbrxSrqH5__50wjzKCQVvuWyLV3SHWfx-udUCFykBqEhpkB",
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-b border-neutral-200 dark:border-neutral-800">
        <div className="container mx-auto px-4 md:px-10">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <div className="size-6 text-[#137fec]">
                <svg fill="currentColor" viewBox="0 0 48 48">
                  <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"></path>
                </svg>
              </div>
              <h2 className="text-lg font-bold font-display tracking-tight">
                PT. Utama Sinergi Sejati
              </h2>
            </div>

            <nav className="hidden md:flex items-center gap-9 text-sm font-medium">
              <Link href="/" className="hover:text-[#137fec] transition">Home</Link>
              <Link href="/about" className="hover:text-[#137fec] transition">About</Link>
              <Link href="/#services" className="hover:text-[#137fec] transition">Services</Link>
              <span className="text-[#137fec] font-bold">Portfolio</span>
              <Link href="/contact" className="hover:text-[#137fec] transition">Contact</Link>
            </nav>

            <div className="flex items-center gap-4">
              <a
                href="/contact"
                className="hidden md:block px-5 py-2.5 bg-[#137fec] text-white rounded-lg font-bold text-sm hover:bg-[#137fec]/90 transition"
              >
                Request a Consultation
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <div className="container mx-auto px-4 py-16 md:py-24">
          {/* Hero */}
          <div className="text-left max-w-4xl mx-auto mb-16 md:mb-24">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 dark:text-white font-display">
              Our Work
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
              Explore our portfolio of successful projects and see how we transform complex industrial challenges into tangible results.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {projects.map((project) => (
              <Link key={project.title} href="#" className="group block">
                <div className="mb-5 overflow-hidden rounded-xl shadow-lg">
                  <div
                    className="h-80 w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.img})` }}
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-display group-hover:text-[#137fec] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-bold uppercase tracking-wider text-[#137fec]">
                    {project.client}
                  </p>
                  <p className="mt-3 text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-100 dark:bg-neutral-900 border-t">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-6 text-[#137fec]">
                  <svg fill="currentColor" viewBox="0 0 48 48">
                    <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold font-display">PT. Utama Sinergi Sejati</h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Your trusted partner in industrial automation and system integration.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                {["Home", "About Us", "Services", "Portfolio"].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#137fec] transition">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-lg">mail</span>
                  <span>contact@uss.co.id</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-lg">call</span>
                  <span>(021) 123-4567</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Location</h4>
              <p className="text-sm leading-relaxed">
                Jln. Industri Utama No. 1<br />
                Cikarang, Bekasi, Indonesia 17530
              </p>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t text-center text-sm text-slate-500">
            © 2024 PT. Utama Sinergi Sejati. All Rights Reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
