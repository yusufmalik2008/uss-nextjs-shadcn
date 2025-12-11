// src/app/contact/page.tsx
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Contact Us - PT. Utama Sinergi Sejati",
  description: "Get in touch with our team for industrial automation, IoT solutions, and technical support.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-6 md:py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="size-8 text-[#137fec]">
            <svg fill="currentColor" viewBox="0 0 48 48">
              <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold">PT. Utama Sinergi Sejati</h2>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="text-neutral-700 hover:text-[#137fec] transition">Home</Link>
          <Link href="/about" className="text-neutral-700 hover:text-[#137fec] transition">About Us</Link>
          <Link href="/products" className="text-neutral-700 hover:text-[#137fec] transition">Products</Link>
          <Link href="/services" className="text-neutral-700 hover:text-[#137fec] transition">Services</Link>
          <span className="text-[#137fec] font-bold">Contact</span>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#quote" className="hidden md:block px-6 py-2.5 bg-neutral-900 text-white rounded-full font-bold text-sm hover:bg-neutral-800 transition">
            Request a Quote
          </a>
          <button className="md:hidden text-2xl">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      <main className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8">
        {/* Hero */}
        <div className="text-left max-w-4xl mb-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="material-symbols-outlined text-5xl text-neutral-400">mail</span>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter">Contact Us</h1>
          </div>
          <p className="text-lg text-neutral-600">
            We're here to help and answer any question you might have. We look forward to hearing from you.
          </p>
        </div>

        {/* Form + Contact Info */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-32">
          {/* Form */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Send us a message</h2>
              <p className="text-neutral-600">Our team will get back to you within 24 hours.</p>
            </div>

            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border-b border-neutral-300 pb-3 text-lg focus:border-[#137fec] focus:outline-none transition"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border-b border-neutral-300 pb-3 text-lg focus:border-[#137fec] focus:outline-none transition"
                />
              </div>

              <input
                type="text"
                placeholder="Subject"
                className="w-full border-b border-neutral-300 pb-3 text-lg focus:border-[#137fec] focus:outline-none transition"
              />

              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full border-b border-neutral-300 pb-3 text-lg focus:border-[#137fec] focus:outline-none resize-none transition"
              />

              <button
                type="submit"
                className="px-8 py-3 bg-[#137fec] text-white font-bold rounded-lg hover:bg-blue-600 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Cards */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-lg bg-neutral-100/60">
                <span className="material-symbols-outlined text-[#137fec] mt-1">alternate_email</span>
                <div>
                  <h3 className="font-semibold">General Inquiries</h3>
                  <p className="text-sm text-neutral-600 mt-1">info@utama.co.id</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-lg bg-neutral-100/60">
                <span className="material-symbols-outlined text-[#137fec] mt-1">call</span>
                <div>
                  <h3 className="font-semibold">Call Us</h3>
                  <p className="text-sm text-neutral-600 mt-1">+62 22 123 4560</p>
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-8">
              <h3 className="font-semibold text-lg mb-6">Department Contacts</h3>
              <div className="space-y-5 text-sm">
                <div>
                  <p className="font-semibold">Marketing Support</p>
                  <p className="text-neutral-600">marketing@utama.co.id / +62 22 123 4567</p>
                </div>
                <div>
                  <p className="font-semibold">Technical Support</p>
                  <p className="text-neutral-600">technical@utama.co.id / +62 22 123 4568</p>
                </div>
                <div>
                  <p className="font-semibold">Customer Support</p>
                  <p className="text-neutral-600">customer@utama.co.id / +62 22 123 4569</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Locations */}
        <section>
          <div className="mb-10">
            <h2 className="text-3xl font-bold mb-3">Our Locations</h2>
            <p className="text-neutral-600 max-w-2xl">
              Visit our offices or get in touch with our teams across Indonesia.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Bandung Office",
                address: "Jl. Industri No. 123, Cikutra, Bandung, Jawa Barat 40132, Indonesia",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhfk2WZ6tvIuI9TgttLPsnqhTZm_CdP1_b_4HCaKLNrbZ-vobFLx6VeH2di26afhmQMpmorhBHBUQHE0ErhXDl-xr4X9cox6QW0KD_SciOH89loRPGqzxPVT5sUNV8H7OxMJ_GeBVOF9sosoak6x3FhbEptvfqNYpVVenTLR1we-N9bSgjquB1Et7xd5kuUYsaMUFnAldGY_gA0vBHbZvluEQoBcnWPM9nm6X4vlsZbjrbrAQkWME7W_4xblbjF2Ec3fO2OhRJIGLc",
              },
              {
                title: "Workshop",
                address: "Kawasan Industri Kopo, Blok B5, Margaasih, Bandung, Jawa Barat 40214, Indonesia",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzbj5a2KvwN3kauzpGj_mgwZpNO7LTU9bko1Xaas9SZS8atChvchOT61qC25akfiDSYb5qVBeHgyRtv4PkdzpwRWWF7zN2RRVKdhbtoiEhpiMMVwjPgRkJwJcG2MvAmAUGK8qcck08MHK3Hu2-14er-PA0AdrdYGxkAJB5eOvptPo8qbZGUJQdBUt7OtwITT7-7mngCvFm8l57EP--4FFQVE1Vjx9t-sr0MLANZQzM9hVqXG6cvrPtgZnQA8SmNOR-J2vrKYsrPR1u",
              },
              {
                title: "Surabaya Office",
                address: "Jl. Jend. Sudirman No. 45, Embong Kaliasin, Surabaya, Jawa Timur 60271, Indonesia",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8DNvRtQFcO6xfCBzU4xXhI7PXYoHoitazyfkjuVuf35i9vn35NJ6AI3idR-WDKtnOTu-rShOyWc8osHWxf5htxlIhFm3sCuyXOw39nI0ygw7dnIgVp_x6L2_FGFBr7FnK0wydwgnWzRHH000IkRL_cdSgtsHsHdFAm04fHzN0nU7sZbXG29IyuPY9LKukYKS0Uw24gBc1hPVDoJpTS2zHE2pIvm3GejV_9PugrzueirlvLK2yjytEDJcYPgyOJy22pfSLhV_aBJnY",
              },
            ].map((loc) => (
              <a
                key={loc.title}
                href="#"
                className="group block border border-neutral-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-[#137fec]/30 transition-all"
              >
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${loc.img})` }}
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{loc.title}</h3>
                  <p className="text-sm text-neutral-600 mb-4">{loc.address}</p>
                  <div className="flex items-center text-[#137fec] font-semibold text-sm">
                    Get Directions
                    <span className="material-symbols-outlined text-base ml-1 group-hover:translate-x-2 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-100 border-t px-4 py-12 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="size-7 text-[#137fec]">
                <svg fill="currentColor" viewBox="0 0 48 48">
                  <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"></path>
                </svg>
              </div>
              <h2 className="text-lg font-bold">PT. Utama Sinergi Sejati</h2>
            </div>
            <p className="text-sm text-neutral-600">
              Your trusted partner in industrial solutions, delivering quality and excellence since 2005.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-neutral-600">
              {["Home", "About Us", "Products", "Services"].map((item) => (
                <li key={item}><a href="#" className="hover:text-[#137fec] transition"> {item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-neutral-600">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">mail</span>
                <a href="mailto:info@utama.co.id" className="hover:text-[#137fec]">info@utama.co.id</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">call</span>
                <a href="tel:+62221234567" className="hover:text-[#137fec]">+62 22 123 123 4567</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Location</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Jl. Industri No. 123, Cikutra, Bandung, Jawa Barat 40132, Indonesia
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-neutral-500">
          © 2024 PT. Utama Sinergi Sejati. All rights reserved.
        </div>
      </footer>
    </>
  );
}
