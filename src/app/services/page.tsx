// src/app/services/page.tsx
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Services - PT. Utama Sinergi Sejati",
  description: "Industrial automation, SCADA, PLC programming, IoT solutions, and system integration services.",
};

const coreCompetencies = [
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXNEWxg1gytZpcQm97kyj8aDz1sI64gi8tVYvjNtB1K99JEmaaeQtf2TjqmlCMKpZnjZiuRzvnZ8TxyfQ5o7fLEkN594OVQuB84NSMeHJffClJuR5ana2x1HIkcK3YZaaEdY317Wunoz7QAJmM4U1pMVpWC1z9lNrvn03oxSbCJ52rUmWQ7AllrQPiFnCIQSEla0gSUE077BO1oLB4MBHBX22V0qdpH7r4QBvHmUn5JGnjpO1PrOfvHrl58fUuGrvmv8x6SuNUUDJ2", title: "Industrial Computer & Automation" },
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCt7Vkr7fjNu06NO-cf0n_nbADYJMieKnoPe2zMROp8auL5tlCaI2k2TVyC42Fb4MUi8Gaw98ZoaP3uKB3R_tqwJOgECdqhnNWCoQasuUQCqbsSIWynkOxkhcbhTVjphteRb1BC2Aoa67lKmP_A9keHQs-Dy9rjEFnaKGtcSx-q0SJoPebkzs-4Ys7LkapWgo0x7AyIX5K49qefMSCoCZuqy91_Zs6oWxBPxKi8NCH8HDR87rTHHXm6wc0Gw9dBhj5xcEG6f344jie1", title: "SCADA HMI Industries" },
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5i0rHFduhADaE9mxGVKYzdCBbS7i7irgiA5S2jpYLHX2yz-MfuyVYi3lXsKvmBtRtZ_TqOKoZdTty_PhRZSuXVgeuzMveuK5zmwr0Djfj-JRgVIoCSC25hYtY-1DZL_2STUwxCn6OyBeDmsS6GPr-gF-APj_NQHhWdjXz3qMLmo4N7in78JdRKn4PBzNGiqSlDbDzObf_eA1TV_mOYe84xFPODJPz0fUPYZhmKYF2ktkimYtf0-mc-h37n5xKTl4ZQwG5GwPp9tTK", title: "PLC Programming" },
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQJUcwqGwVfq5YgRl5WJ1YKKWpe2N2P0sFSYLgDrWjpwJ1MNIix2gpD3Gdae_gj5pyn1qvvEAyqASGD2rX39_Mnh3JOAa_cjds6L7Kgy_r8-WGHFSW7kXgGG0pIqJEHAsp90Rk1HuM-DHVrN74zmaGf1DtIN9QlFSS0-7ji6P2GgMPVntbE-kk4qzAIvkGBKXoxHHpU_tVJRZUFCe9vqmTnnD25MKYVTRvH-m2rbNgn6uF9ybn115TK1ZGYoF3SrDWcjdv28UOCKN0", title: "Andon System" },
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmezTawCGjrSazXx7eIv0Nx_jqyKXUZnzSg-90R0-XQ0nVIGA4pv9Th-LWL6XNDLrg4mQQD9W8_58fCSzZLi3pAxWPMwmtJkRHN_66--H89dGpGgO9iT0x95sfqTyQL7j3hqjha82r185WFAmso1g3H04SDLJ2hTjvXziKnxMeMgj4R_-eOICM0t96ToQpt_7rNVKFgYOnIS_47PSwCEykvmp24CwCoExV-jP0tJMt2WgC274gPSoxp2Rf5Yp3LuT-KpKKnMlSHeGz", title: "IT & Software Engineering" },
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZrXg9zwnwX_6DwN7aMHLOGvjcFV3TaVUjt5imovZy-xPj2-pzvKwMG8JKjNV7BgRMcp0dVY58NTYz4rBlUxavRrxW2c-1ksKFqeAmGSJ5F4L7uhUZg7i-GcD6TzanO566Zb63v5cih4kio5l9rGDwrCVdyjavXsppm4RdEX2AXI6TUoO6IzCY9o1JO0ZpgdIxUB4ZaufB4VYzPOBtUbFVO1BIYKsns2Nl9DhWRifaqeKCZ38qjhlqWu_Xa_rjBVlG2nQVtkVIEGDJ", title: "Software Integration" },
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbPvkDKwpntz3m2aZDIqytEEI8sCrD0ezqduu39W7eGbj183D-E7kRwcI8feanOVO0zxW87dutMu7i7ldJM7457cfEbaGmD-V-Hz1EtnNabYYfMnPf3g9957PgpKoL6Fr0wLs7B0bR0R-FSNN5KdIdXUtxMBVhCIO45YZ5lqVxRmDhZ-LViS_8Wr_I6sJ3-SHHZYC1FrHYQesz1X0RzE-FSPYgBzDWBN08vuS_4Jg5Gw8cEBox7kBi5XEx1KdfFDwPysktvyXwNrrv", title: "System Integrator" },
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSFS-MSAM9NnrXLsVis-pVDPIm0BqWDV1JVnZ9ADf2vojuakyg6mndWWFh5wxBYTa_p46LCP2IGjNufdKznfPAN1ZW-GwbptCWMNt9_SjUc20erVxgC8qNpH8swbELhvfkR35T2LqRN7uG5USpNk89CTOSzSg957FU6Q4xH0qjZ_S1JdvvTmjrKGNyyyGDdby-sVP9ozhAWA5fzjbLk0JKqgcFUPZdpiwEFmjHewXJrCQnomW6ZLDS2wglQ0nsrITgqOXQVmrR5WrL", title: "Remote Monitoring" },
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuLih58OSpArRDJi-lyH5NK5V7POHVVmc1Y2_w121n4bXC33uikyecXllrAEx0muE1DUQKHuaoMlk9EwmqGQfHXM76PpQ38xszp_JNLL7K8fHakjc4TUCu7WB3c7dCZ1vy3NBNsGb7DUKyMKDCxJO7vvvgB5_AKlPkLLEZi4UsQJCzHLtglnM0l9Uh9OTzdNKEkczZkSzihZajGAEK26FfRe1kUBycgcvIs7UJwIssrGwOIEBxTiwWyRyzA_shR8_EbSMv--uSWQuu", title: "Instrument Technology" },
  { icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEiHiZW6yULJaphp0-1-lRn4PQNBUSW84NJVIjeIadr75ZYAXLjjmtwAGbOJym3zd4lXipw1dgdU6xyAEkBGGqp_H6NbDbw-AUgdK8aBenfEu_SpEm9FpVJ2TPhP0InObtuBwImrhAwgLjGamb36DK4Fvd7tgOHbelMMNYUhGV8Mjml5NSlm4Gku1O322TmuELQXth8cMCvwzP-xoKCnZQ4H0DWpPfFmC9cWVnEUfUac_PgBK-kzLI1taGJe6pqJ3XyYd3t1Cb2Z91", title: "Cost-Effective Monitoring" },
];

const applications = [
  { tag: "Application", title: "Web, Mobile, & Desktop Apps", desc: "Customized applications to deliver exceptional user experiences and transform your ideas into reality." },
  { tag: "System", title: "Andon System", desc: "Real-time system to quickly identify and address production issues, with secure and accessible data." },
  { tag: "Management", title: "Fleet Management System", desc: "Optimize your fleet operations with real-time tracking, maintenance scheduling, and performance analytics." },
  { tag: "Control", title: "SCADA", desc: "Supervisory Control and Data Acquisition systems for comprehensive industrial process monitoring." },
  { tag: "Products", title: "Wellintech Products", desc: "Leading software solutions for industrial automation and data visualization." },
  { tag: "Management", title: "Asset Management", desc: "Maximize asset performance and longevity with our comprehensive tracking and maintenance solutions." },
];

const iotProducts = [
  "Security and Safety System",
  "One Gate System",
  "USS Tower Lamp",
  "RENITY ARTEMIS Ultra Wide Band",
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzhlFzItMEqAPs10dXbz-O4WSR56VJXVCMfU0qPW_Mkd_DymYl-ftW8N0eqnNKqRyONI5aNS4X_WfHGxqfulxUCPui24UK8MTLDXpaEmucdgehSXr04EwGYPocLAea6rUgwG2OYoBuPHJMuWvArjTJOGwoOXAS-GTo5tdHLaRQX9Hca_MaxBBj35wBJNf-ztVbbu2i-acNcEptvJvEficq29aJV8jikbYL1PhcWS3cyjTRcVFUu5prxTuLLgRrZrcOAvMc7Tvjvzad"
                alt="Logo"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="font-bold text-lg tracking-tight">PT. UTAMA SINERGI SEJATI</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <Link href="/" className="text-gray-600 hover:text-black dark:hover:text-white">Home</Link>
              <Link href="/about" className="text-gray-600 hover:text-black dark:hover:text-white">About</Link>
              <span className="font-semibold text-black dark:text-white">Service</span>
              <Link href="/portfolio" className="text-gray-600 hover:text-black dark:hover:text-white">Portfolio</Link>
              <Link href="/contact" className="text-gray-600 hover:text-black dark:hover:text-white">Contact</Link>
            </nav>

            <button className="md:hidden p-2">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      <main className="py-24 sm:py-32">
        {/* Hero */}
        <section className="text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tighter leading-tight">
              Our Services & Solutions
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We deliver innovative and reliable industrial solutions, from automation to IoT, engineered to drive your success forward.
            </p>
          </div>
        </section>

        {/* Core Competencies */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10">
              <span className="material-symbols-outlined text-4xl text-blue-600">emoji_objects</span>
              <h2 className="text-3xl font-bold">Core Competencies</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {coreCompetencies.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800"
                >
                  <Image src={item.icon} alt="" width={32} height={32} className="h-8 w-8" />
                  <span className="text-sm font-medium">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Applications */}
        <section className="py-20 bg-gray-50 dark:bg-neutral-900/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10">
              <span className="material-symbols-outlined text-4xl text-blue-600">apps</span>
              <h2 className="text-3xl font-bold">Product Applications</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {applications.map((app) => (
                <div key={app.title} className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">{app.tag}</span>
                  <h3 className="mt-3 text-xl font-bold">{app.title}</h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">{app.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industrial IoT Products */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-10">
              <span className="material-symbols-outlined text-4xl text-blue-600">hub</span>
              <h2 className="text-3xl font-bold">Industrial IoT Products</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {iotProducts.map((product) => (
                <Link
                  key={product}
                  href="#"
                  className="group block p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900/50 transition"
                >
                  <h3 className="text-xl font-bold">{product}</h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    {product === "Security and Safety System" && "Combined systems for intrusion prevention, fire protection, and gas detection."}
                    {product === "One Gate System" && "Efficient traffic flow and parking management with creative solutions."}
                    {product === "USS Tower Lamp" && "Advanced signaling devices for industrial status and alerts."}
                    {product === "RENITY ARTEMIS Ultra Wide Band" && "High-precision location tracking and IoT communication."}
                  </p>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <a
                href="#"
                className="inline-flex items-center px-6 h-11 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                View All IoT Products
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsZnoMbrCfwmTA0z9DmzsrP1bRDc-v9kFEU87CZcAje80pjKly9J5n1TaMfy6x72M0alFAxmrwUm6JM87S_u1gt8t5ZxLGvLr_VFEapfGC7sGlaFHUBhQDyEh-zGSQGKwghcT5qcCbPaBNQEKWhxnc2ICE6fuyp5XsqvYQ4MtfOFcSJ4yY2gvcjFDjU1PD094r2Otc86WsfxDJ8oNOXd2vbk9uU2-y5EP9GI3Katk_cs5KHj4WHsnJwzvjpN4w0mlFHBx8uPYAykZE"
                  alt="Logo"
                  width={32}
                  height={32}
                  className="h-8 w-8"
                />
                <span className="font-bold text-lg">PT. UTAMA SINERGI SEJATI</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm">
                Your partner in industrial automation and digital transformation.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
              {["Solutions", "Company", "Legal", "Connect"].map((col) => (
                <div key={col}>
                  <h3 className="text-xs font-bold uppercase tracking-wider mb-4">{col}</h3>
                  <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                    <li><a href="#" className="hover:text-black dark:hover:text-white">Link 1</a></li>
                    <li><a href="#" className="hover:text-black dark:hover:text-white">Link 2</a></li>
                    {col === "Legal" || col === "Connect" ? null : <li><a href="#" className="hover:text-black dark:hover:text-white">Link 3</a></li>}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t text-center text-sm text-gray-500">
            © 2024 PT. Utama Sinergi Sejati. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
