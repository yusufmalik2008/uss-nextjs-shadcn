// src/app/about/page.tsx
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us - PT. Utama Sinergi Sejati",
  description: "Engineering the future of industry with cutting-edge automation and IoT solutions.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuChKpyZnsEDRjx0JKxo3Q9WfZpnf0vYTA2MOtUI6kYIH5fmmxjsX0SkINk4OPMIDklYEVU3qNmSHXFuppe6sr_O8Y0-3erlo90nX8Wcyco8u-BUWe_iWgxNAS_3OwOLTqURTVnRxfqfXRrZgFgYvTFJvt21c3X2eE2mUUYb-CLrYB1Tws3BfMNO6CXCebU_MV98Oah_TqdkaGIffOqlA2o4bsPJNTP2wjd5EZWRbWNjW1LNMQMjXWFH00c76EC0Cul9XOxpizqkwuyR"
                alt="Logo"
                width={40}
                height={40}
                className="h-10 w-auto"
              />
              <span className="ml-3 text-lg font-bold tracking-wide">PT. UTAMA SINERGI SEJATI</span>
            </div>

            <nav className="hidden md:flex items-center space-x-10 text-slate-500">
              <Link href="/" className="hover:text-slate-900 transition">Home</Link>
              <Link href="/about" className="text-slate-900 font-semibold">About</Link>
              <Link href="/services" className="hover:text-slate-900 transition">Service</Link>
              <Link href="/portfolio" className="hover:text-slate-900 transition">Portfolio</Link>
              <Link href="/contact" className="hover:text-slate-900 transition">Contact</Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 mb-4">
                <span className="material-symbols-outlined text-xl">corporate_fare</span>
                About Us
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-slate-900">
                Engineering the Future of Industry
              </h1>
              <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
                We are an experienced and reliable company dedicated to solving your business challenges with state-of-the-art information and automation technology.
              </p>
            </div>
          </div>
        </section>

        {/* Images */}
        <section className="pb-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD56SliWEixcI-ku9_DRS_4MNjesC9t7kzLOOH_HnMKjryVLf7avxKjr6Fa0EDQdqoS_IiPV7VI6DPj5qyYm7-ZVM6I6tmUBXaavAJMhZxophVjH_SMIjeK2bi7CD0vLEClrN4dBPR-bNCFL5Wi80Jg_5267WLVMPYefMLQkv4h89koILKpwTnzVqVqg2Jh8gdl7jkrlaen2ARMGK6A1gr3o3UDjQwpmdeGLnKCX283sWWCTjob190ZBfBT_gLiGhtODpkg3dLgPaCA"
                  alt="Robotic arms in factory"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl mt-8 md:mt-16">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_pR59Zg4rYwOrGLglxvQM2gC7kRGAMtkKYY3VKry08335s_1W9Sd0xKgg9cMAv9kCU9k_R1uqmJm22LBewEetceOQNtA-WmXeH1A2SKUxWpo21p8VleNjmXC14AgblGcPCoy7iArVUCNCbZpuLUTB-77BvFroRDWh_euMv3vFMl1RasKIBXOtbN5K-FaB3nFgkK5yNKIyk7raw-xZs4JvqV2RJ2o7iAU2BYVTUy5gjHp6IM4JKGVD2v43WHiKRqxuGY5Ea-MEF2PZ"
                  alt="Close-up robotic arm"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision, Mission, Commitment */}
        <section className="pb-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="mb-16">
                <p className="text-base font-semibold text-slate-500">Our Foundation</p>
                <h2 className="mt-2 text-4xl sm:text-5xl font-bold text-slate-900">Our Core Principles</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-12">
                  <div className="relative pl-16">
                    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
                      <span className="material-symbols-outlined text-2xl">visibility</span>
                    </div>
                    <h3 className="text-xl font-semibold">Our Vision</h3>
                    <p className="mt-2 text-slate-600">
                      To become a trusted Integrator Company based on information and automation technology, providing efficient and effective solutions for every industrial business process.
                    </p>
                  </div>

                  <div className="relative pl-16">
                    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
                      <span className="material-symbols-outlined text-2xl">rocket_launch</span>
                    </div>
                    <h3 className="text-xl font-semibold">Our Mission</h3>
                    <p className="mt-2 text-slate-600">
                      To be always responsive and alert in providing optimal solutions to every problem and need of our valued partners and clients.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 lg:p-12">
                  <h3 className="text-2xl font-semibold">Our Commitment</h3>
                  <p className="mt-4 text-slate-600">
                    We provide specific and tailored solutions for every one of our customers. With the rapid development of information and automation technology, we understand that every process must be effective and efficient.
                  </p>
                  <div className="mt-8 border-t border-slate-200 pt-8 space-y-6">
                    {[
                      { icon: "groups", title: "Excellence Team", desc: "Experienced & Certified Engineering" },
                      { icon: "verified_user", title: "Access Care", desc: "Guaranteed reliability and peace of mind" },
                      { icon: "construction", title: "Industrial Grade Tools", desc: "Reliable, industry-standard devices" },
                    ].map((item) => (
                      <div key={item.title} className="flex items-start gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border">
                          <span className="material-symbols-outlined text-xl">{item.icon}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{item.title}</h4>
                          <p className="text-sm text-slate-500">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Solutions */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-900">Our Core Solutions</h2>
              <p className="mt-4 text-lg text-slate-600">
                We provide the best solutions to grow your business, leveraging cutting-edge technology and deep industry expertise.
              </p>
            </div>

            <div className="max-w-5xl mx-auto grid md:grid-cols-2 divide-x divide-slate-200 bg-slate-200 rounded-2xl overflow-hidden">
              <div className="bg-white p-12 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                  <span className="material-symbols-outlined text-3xl">hub</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Industrial IoT Solution</h3>
                <p className="text-slate-600 mb-6">Provide the Best Industrial IoT Architecture Solutions to Grow Your Business</p>
                <a href="#" className="font-semibold inline-flex items-center group">
                  Read More <span className="material-symbols-outlined ml-1 group-hover:translate-x-1 transition">arrow_forward</span>
                </a>
              </div>
              <div className="bg-white p-12 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                  <span className="material-symbols-outlined text-3xl">apps</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Application Solutions</h3>
                <p className="text-slate-600 mb-6">Provide the Best Application Solutions to Grow Your Business</p>
                <a href="#" className="font-semibold inline-flex items-center group">
                  Read More <span className="material-symbols-outlined ml-1 group-hover:translate-x-1 transition">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center mb-4">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDujdV0g5mOoFl7oUy8Cj5d7PoI_otgOlObnc0t-Ojw9_EbasUIfa-W90BIyPaWUbZy6puGQQdwyE97eWCjfnjQHdsEJKjDqxS0h6Jtq8fbIDlqSnBfj7DYhWHZ3-mOqmdRGz0mrkkjUgBR_be8Rtny05c5a_Q7UaZPpHfVPThl9mc7BkfNrYgiOYSjSvWDl9NOsDO-mjIj_-2vNqTbKwIFAYZO49G9U9FxhVHws-YmDhqqjS601UeTQKkUIooJegqGKKn7YexQ0RIZ"
                  alt="Footer Logo"
                  width={40}
                  height={40}
                  className="h-10 w-auto"
                />
                <span className="ml-3 text-lg font-bold">PT. UTAMA SINERGI SEJATI</span>
              </div>
              <p className="text-sm text-slate-600">We are Very Innovative For All Industrial Business</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3 text-sm text-slate-600">
                {["Home", "About", "Service", "Portfolio", "Contact"].map((link) => (
                  <li key={link}><Link href={link === "Home" ? "/" : "#"} className="hover:text-slate-900">{link}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <div className="space-y-4 text-sm text-slate-600">
                <div><p className="font-medium">Marketing Support:</p><p>+62 821 2732 3259</p></div>
                <div><p className="font-medium">Technical Support:</p><p>+62 821 2732 3259</p></div>
                <div><p className="font-medium">Email:</p><p>info@uss.co.id</p></div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Location</h3>
              <div className="space-y-4 text-sm text-slate-600">
                <div><p className="font-medium">Bandung Office:</p><p>Jalan Bahagia I No.17, Maleber, Andir, Bandung</p></div>
                <div><p className="font-medium">Surabaya Office:</p><p>Jl. Ngagel Wasana I no.35, Gubeng, Surabaya</p></div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t py-6 text-center text-sm text-slate-500">
          Copyrights © 2023 All Rights Reserved by UTAMA SINERGI SEJATI, PT.
        </div>
      </footer>
    </>
  );
}
