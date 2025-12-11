// src/app/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-[#FDFDFD]/80 backdrop-blur-md z-50 border-b border-gray-200/60">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <Link href="#" className="flex items-center gap-2.5">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGirp56P46JowhxNFhia81OHJygDjPPva0O0F0menXi_fNfb6UxpEJ6HuK-05IXp7tJSht_Yz4TSWm2U6Ig-atpDktvQ7PWuIuHuzH5VL7zzd4tyF2iOW697oCc4QH3IEimgyk9CRbCJw6YIIC7M4ZmG76y6-sxFwiNeaF-o_m_2H_SaYfUoQDV1GVSTZtAAUL6-GfPWR7t-hlBlEl-Xd5dQpyRUNPHBnWP9G70khdSoBc2CnUge1GxDZrkhQbUE8TbPS-PawEdH6F"
                alt="Logo"
                width={128}
                height={32}
                className="h-8 w-auto"
              />
              <span className="ml-3 font-semibold text-gray-900 hidden sm:block">
                Utama Sinergi Sejati
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1 bg-gray-100/70 px-2 py-1 rounded-full">
              <a href="/" className="px-4 py-1.5 text-sm font-medium rounded-full hover:bg-white transition">Home</a>
              <a href="/services" className="px-4 py-1.5 text-sm font-medium rounded-full hover:bg-white transition">Services</a>
              <a href="/about" className="px-4 py-1.5 text-sm font-medium rounded-full hover:bg-white transition">About</a>
              <a href="/portfolio" className="px-4 py-1.5 text-sm font-medium rounded-full hover:bg-white transition">Portfolio</a>
            </nav>

            <div className="hidden md:flex items-center gap-6">
              <a href="/contact" className="text-sm font-medium">Contact Us</a>
              <a href="/contact" className="bg-gray-800 text-white px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-700 transition">
                Get Started
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>

            <button className="md:hidden text-2xl">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="pt-40 pb-24">
          <div className="container mx-auto px-6 text-center">
            <span className="inline-block bg-gray-100 text-gray-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
              Engineering The Future
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-gray-900 max-w-5xl mx-auto">
              Integrated Solutions for Modern Industry
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
              We provide premier solutions in Electrical, Mechanical, Automation, and Industrial PC distribution.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#" className="bg-gray-800 text-white py-3 px-8 rounded-full font-medium hover:bg-gray-700 transition">
                Explore Our Solutions
              </a>
              <a href="#" className="bg-white border border-gray-200 text-gray-700 py-3 px-8 rounded-full font-medium hover:bg-gray-50 transition">
                View Products
              </a>
            </div>

            <div className="mt-20">
              <div className="relative rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm">
                <Image
                
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuXDqJVYN2YsSaodEJrzFquxcruW4MHlN0vn2QQiuuV7cx6hDpPuIBTBn9F0SPvzmcJ14QtrML2ymVZwUXYZyAcA6wnLUmUdc3XgXDxLVBbrc0eM8ZZbIOFytd-ce0VW-3QL5NstrKqvmwt6d7wmvs_c7xcYwfPktFQ1wKKtyT6Z_MmSo34cN7gauIIwmRXKWo2pgMvYT-WuVtFPvI72FAcDW0j7owHPo-VdF44qZecNcZYP0yAI2qicT6H1fiveHIL0MZXKlTd7gB"
                  alt="Factory automation"
                  width={1200}
                  height={600}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Trusted By */}
        <section className="py-20">
          <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-8">Trusted by Industry Leaders</p>
            <div className="flex flex-wrap justify-center items-center gap-12">
              {[
                "https://lh3.googleusercontent.com/aida-public/AB6AXuDwi_bV4Y0BEDSSHQP8YCm3DRz6kTCrP9n9IEUrr3DwvjBf7_6zx206KfPZvjyOgmBckS3MZvjlbsPVJu1AHTzdMZ1PwJ37hGb_zBkxABobxeutK5s9yewB1oriQ8UahS2uM-yp-NIguX5qC__BuVimo979r1yUcXCqN8yYHsCaMO4GXhKIHL1aGlnuwT1LAAT73LRSb3yAf9Q7rH80m3XMISfG_JWqkLS_or2AeWZiHbbMmPv71DPn8urO54qJoOwhiCDSXhDJKfI3",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuCzH07AMr0w2KegL-XjSD3zbrK_PcA1LQRam7HFApfAb781fCKB-YYZ6klmC0vS4FF07Ilw53YSH4uUfxhMk6cDcIOESvcuJg7u5E-pJGtouMPvWmMK67_1WnDDC8mWKNnZB-dUVFJNAIg4Ry31K7_OEsWUnRDTa2WmGzrwAK0N38V_qOInVRFI2eUDgVgMDSA8SXvLSmTO89CZ6-kpBBjeK7m9wq6kgmgiFvbM6Nxi8XCx8fIfAuOCVR0yN6RY3ZrYhjBTJskvP_1v",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuCLLz0rGF4LpsKWqfbO58iIir8SrOA3_fvpGuI2iNF0JQJVBJ56o2cFu0DqFdpoJwyEeM_JYPMhL1B4S_4GFvowKm34lzkglLtXJeCAc1erNchQa5Sy6xQQgngcCh6wv2e9_ihB36KHRciYjx2N5K8KsmXSyyV_RU0Gcsy15_S9rwn327ytspriDoqFCjmjuG9SIvxWn23CM1l8SOrD0zWEun6EUkOgtD-2nWlFjUBVJdcsJ1SsxDrfzfzg2K5WGFN2GlehajdEW1mY",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuA-4uF6Huc7gLEKoGLjcJytgfAC2BfJk9fu8hiny-8OmvDCCVZCgVAaZQ646cRRAinbLs7k0UNYsH5QmnO1cbEvtPya5alQu_Ft8hZJ7QL8jyhd0--ZOWCT5UNneAncebdL0Bjpn_ttHLuhbr9GGJUDaxK-SS9PVbUa6vDtozJkIHwPPFOU5qGLY6fdQc8KlSE2jarpFLIFkitoRDxXFy9u6kk9Jg-IKqnClvMMnVvmY759gMgRs3a-dd7g0UuNPhrUeRqClkG0vM_-"
              ].map((src, i) => (
                <Image key={i} src={src} alt="Partner logo" width={140} height={40} className="h-7 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition" />
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24">
          <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Our Competence</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">Comprehensive Industrial Solutions</h2>
            <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
              We deliver end-to-end services, from advanced automation to custom programming.
            </p>

            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "memory", title: "Automation & Robotic", desc: "Streamlining your operations with advanced automation." },
                { icon: "computer", title: "Industrial PC", desc: "Rugged computing for demanding environments." },
                { icon: "code", title: "Programming & Services", desc: "Custom software and expert support." },
                { icon: "hub", title: "Industrial IoT", desc: "Connecting systems for smarter decisions." },
              ].map((item) => (
                <div key={item.title} className="p-6 bg-white rounded-xl border border-gray-200/80 text-left">
                  <span className="material-symbols-outlined text-3xl p-3 bg-gray-100 rounded-lg inline-block">{item.icon}</span>
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24">
          <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Why Choose Us</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">Pioneering Progress Through Precision</h2>

            <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {["Innovation", "Expertise", "Partnership"].map((word) => (
                <div key={word} className="p-8 bg-white rounded-xl border border-gray-200/80">
                  <h3 className="text-xl font-semibold mb-3">{word}</h3>
                  <p className="text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
              ))}
            </div>

            <div className="mt-16 grid grid-cols-2 text-center border-t border-gray-200/80 max-w-2xl mx-auto">
              <div className="py-10 border-r border-gray-200/80">
                <p className="text-5xl font-bold text-gray-900">10+</p>
                <p className="mt-2 text-sm text-gray-500 uppercase">Years of Experience</p>
              </div>
              <div className="py-10">
                <p className="text-5xl font-bold text-gray-900">500+</p>
                <p className="mt-2 text-sm text-gray-500 uppercase">Projects Completed</p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="py-24 bg-gray-50">
          <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Our Portfolio</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">Proven Success in Action</h2>

            <div className="mt-16 grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="bg-white p-8 rounded-xl border border-gray-200 text-left">
                <p className="text-sm font-medium text-gray-500">CLIENT</p>
                <p className="text-xl font-semibold mt-1">PT Sanghiang Perkasa</p>
                <p className="text-sm font-medium text-gray-500 mt-6">OUR CONTRIBUTION</p>
                <p className="text-gray-600 mt-2">Implemented automation system → 30% efficiency increase.</p>
                <div className="mt-8 grid grid-cols-2 gap-4 text-center border-t pt-6">
                  <div><p className="text-3xl font-bold">30%</p><p className="text-sm text-gray-500">Efficiency</p></div>
                  <div><p className="text-3xl font-bold">20%</p><p className="text-sm text-gray-500">Cost Reduction</p></div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl border border-gray-200 text-left">
                <p className="text-sm font-medium text-gray-500">CLIENT</p>
                <p className="text-xl font-semibold mt-1">PT. Panasonic Gobel Energy Indonesia</p>
                <p className="text-sm font-medium text-gray-500 mt-6">OUR CONTRIBUTION</p>
                <p className="text-gray-600 mt-2">Custom IoT solution for real-time monitoring.</p>
                <div className="mt-8 grid grid-cols-2 gap-4 text-center border-t pt-6">
                  <div><p className="text-3xl font-bold">99%</p><p className="text-sm text-gray-500">Uptime</p></div>
                  <div><p className="text-3xl font-bold">40%</p><p className="text-sm text-gray-500">Savings</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer / Contact */}
        <footer id="contact" className="bg-white py-24">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase">Contact Us</p>
                <h2 className="mt-3 text-4xl font-bold text-gray-900">Let's Build the Future Together.</h2>
                <p className="mt-4 text-gray-600 max-w-md">Have a project in mind? We're ready to help.</p>
                <a href="mailto:info@sinergisejati.com" className="mt-8 inline-flex items-center gap-2 bg-gray-800 text-white py-3 px-6 rounded-full font-medium hover:bg-gray-700 transition">
                  Get in Touch
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
              </div>

              <div className="grid sm:grid-cols-2 gap-12">
                <div>
                  <h4 className="font-semibold mb-4">Company</h4>
                  <ul className="space-y-3 text-sm text-gray-600">
                    <li><a href="#about" className="hover:text-gray-900">About Us</a></li>
                    <li><a href="#services" className="hover:text-gray-900">Services</a></li>
                    <li><a href="#portfolio" className="hover:text-gray-900">Portfolio</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Contact</h4>
                  <ul className="space-y-4 text-sm text-gray-600">
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-base mt-0.5">location_on</span>
                      <span>Jl. Industri No. 1, Jakarta, Indonesia</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-base">email</span>
                      <a href="mailto:info@sinergisejati.com">info@sinergisejati.com</a>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-base">phone</span>
                      <a href="tel:+62211234567">+62 21 1234 567</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-20 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
              © 2024 PT. Utama Sinergi Sejati. All Rights Reserved.
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
