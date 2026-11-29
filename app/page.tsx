
import type { ReactNode } from "react";
import QuoteForm from "./QuoteForm";

const whatsappNumber = "254112609767";

const services = [
  {
    number: "01",
    title: "Website Design",
    description:
      "Modern, professional websites that help your business build trust and attract more customers.",
    tags: ["Business websites", "Company profiles", "Landing pages"],
  },
  {
    number: "02",
    title: "E-commerce Development",
    description:
      "Online stores that allow customers to discover products and shop conveniently.",
    tags: ["Online stores", "Product catalogues", "Payments"],
  },
  {
    number: "03",
    title: "Website Redesign",
    description:
      "Transform your existing website with modern design and improved performance.",
    tags: ["Modernisation", "Mobile optimisation", "Performance"],
  },
  {
    number: "04",
    title: "Digital Solutions",
    description:
      "Practical digital systems and web applications designed around your business needs.",
    tags: ["Web applications", "Business systems", "Support"],
  },
];

const projects = [
  {
    number: "01",
    name: "Dowami",
    category: "E-commerce",
    description:
      "An online shopping platform for cameras, CCTV, drones, lenses and security equipment.",
    url: "https://dowami.co.ke",
    status: "Live Website",
  },
  {
    number: "02",
    name: "Toureka Trails",
    category: "Tourism & Travel",
    description:
      "A tour and travel platform designed to present Kenyan safari packages and support customer bookings.",
    url: "https://savanna-simba-trails.vercel.app/",
    status: "Live Website",
  },
  {
    number: "03",
    name: "St Georges Academy",
    category: "Education",
    description:
      "A school website concept with a clear admissions journey and a demonstration application-management dashboard.",
    url: "https://st-georges-academy.vercel.app/",
    status: "Live Website",
  },
];

const packages = [
  {
    name: "Starter",
    price: "15,000",
    description: "For small businesses getting started online.",
    features: [
      "Up to 3 pages",
      "Mobile-friendly design",
      "WhatsApp contact button",
      "Basic SEO setup",
      "Contact information",
    ],
  },
  {
    name: "Business",
    price: "25,000",
    description: "For established businesses ready to grow.",
    popular: true,
    features: [
      "Up to 7 pages",
      "Custom professional design",
      "Contact form",
      "Image gallery",
      "Basic SEO setup",
      "WhatsApp integration",
    ],
  },
  {
    name: "Premium",
    price: "40,000+",
    description: "For businesses needing advanced functionality.",
    features: [
      "Custom website design",
      "Advanced functionality",
      "Booking or enquiry features",
      "SEO setup",
      "Priority support",
      "Custom integrations",
    ],
  },
];

function WhatsAppLink({
  children,
  className,
  message,
}: {
  children: ReactNode;
  className: string;
  message?: string;
}) {
  const url = `https://wa.me/${whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B1220] text-white">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1220]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">

          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-xl font-black">
              D
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight">DOWAMI</p>
              <p className="-mt-1 text-[10px] font-semibold tracking-[0.28em] text-slate-400">
                SOLUTIONS
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#home" className="hover:text-orange-400">Home</a>
            <a href="#services" className="hover:text-orange-400">Services</a>
            <a href="#portfolio" className="hover:text-orange-400">Portfolio</a>
            <a href="#about" className="hover:text-orange-400">About</a>
            <a href="#pricing" className="hover:text-orange-400">Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold transition hover:bg-orange-600 md:inline-flex"
            >
              Get a Quote
            </a>

            <details className="relative md:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                ☰ <span>Menu</span>
              </summary>

              <nav className="absolute right-0 top-14 z-50 flex w-56 flex-col gap-5 rounded-xl border border-white/10 bg-[#111C2D] p-6 text-sm font-medium shadow-2xl">
                <a href="#home">Home</a>
                <a href="#services">Services</a>
                <a href="#portfolio">Portfolio</a>
                <a href="#about">About</a>
                <a href="#pricing">Pricing</a>
                <a href="#contact" className="font-bold text-orange-400">
                  Get a Quote →
                </a>
              </nav>
            </details>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden bg-[#101C2D]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/5" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/5" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">

          <div>
            <p className="mb-7 inline-flex rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
              Digital solutions for modern businesses
            </p>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Your business deserves a{" "}
              <span className="text-orange-500">
                stronger online presence.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              We build professional, mobile-friendly websites that help
              Kenyan businesses explain what they offer, earn customer trust
              and turn online visits into enquiries.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-lg bg-orange-500 px-7 py-4 font-bold transition hover:-translate-y-1 hover:bg-orange-600"
              >
                Start Your Project →
              </a>

              <WhatsAppLink
                message="Hello Dowami Solutions, I would like to discuss a website for my business."
                className="rounded-lg border border-white/20 px-7 py-4 font-semibold transition hover:border-orange-500 hover:bg-white/5"
              >
                Chat on WhatsApp ↗
              </WhatsAppLink>
              <a
                href="#portfolio"
                className="rounded-lg border border-white/20 px-7 py-4 font-semibold transition hover:border-orange-500 hover:bg-white/5"
              >
                View Our Work
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              <div>
                <p className="text-lg font-bold sm:text-xl">Creative</p>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">Modern design</p>
              </div>
              <div>
                <p className="text-lg font-bold sm:text-xl">Responsive</p>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">Mobile friendly</p>
              </div>
              <div>
                <p className="text-lg font-bold sm:text-xl">Reliable</p>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">Ongoing support</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
              <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-6 sm:p-9">

                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-orange-500" />
                    <span className="text-sm font-bold">Your digital future</span>
                  </div>
                  <span className="text-xs text-slate-500">DOWAMI / 01</span>
                </div>

                <div className="py-12">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                    Designed to grow
                  </p>
                  <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
                    Ideas into digital experiences.
                  </h2>
                  <p className="mt-5 leading-7 text-slate-400">
                    A clear message. A thoughtful design. A website that works
                    for your business.
                  </p>
                  <div className="mt-8 flex items-center gap-3">
                    <div className="h-2 flex-1 rounded-full bg-orange-500" />
                    <div className="h-2 w-12 rounded-full bg-white/10" />
                    <div className="h-2 w-6 rounded-full bg-white/10" />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-5 text-[10px] font-semibold text-slate-500 sm:text-xs">
                  <span>DESIGN. DEVELOP. GROW.</span>
                  <span className="text-orange-500">DOWAMI SOLUTIONS</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-xl border border-white/10 bg-[#111C2D] px-6 py-4 font-bold shadow-xl sm:block">
              Built for business growth.
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#0B1220] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              What we do
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Digital services that make a difference.
            </h2>
            <p className="mt-5 leading-7 text-slate-400">
              Practical, professional solutions to help your business compete
              and grow online.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.number}
                className="rounded-2xl border border-white/10 bg-[#111C2D] p-7 transition hover:-translate-y-1 hover:border-orange-500/60 hover:shadow-xl hover:shadow-orange-500/5"
              >
                <span className="text-sm font-bold text-orange-500">
                  {service.number}
                </span>
                <h3 className="mt-7 text-xl font-bold">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {service.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-y border-white/5 bg-[#101C2D] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <div className="rounded-3xl border border-white/10 bg-[#0B1220] p-10 sm:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Our approach
            </p>
            <h2 className="mt-6 text-4xl font-extrabold leading-tight">
              Good technology should make business easier.
            </h2>
            <p className="mt-6 leading-8 text-slate-400">
              We believe every business should have access to a professional
              online presence. Our focus is on useful design, clear
              communication and solutions that serve real customers.
            </p>
            <div className="mt-9 h-1.5 w-24 rounded-full bg-orange-500" />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              About Dowami
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              A digital partner for growing businesses.
            </h2>
            <p className="mt-6 leading-8 text-slate-400">
              Dowami Solutions is a digital services company focused on
              helping businesses establish and improve their online presence
              through thoughtful website design and practical technology.
            </p>
            <p className="mt-4 leading-8 text-slate-400">
              From a simple business website to a complete online store, we
              aim to make the process straightforward, transparent and focused
              on your goals.
            </p>
            <a href="#contact" className="mt-8 inline-flex font-bold text-orange-500 hover:text-orange-400">
              Let&apos;s discuss your business →
            </a>
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="border-y border-white/5 bg-[#101C2D] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              A simple process
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              From your idea to a website that is ready for customers.
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              Clear steps, direct communication and a website shaped around
              what your business actually needs.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Tell us about your business",
                description: "Share your goals, the pages you need and the features that will help your customers.",
              },
              {
                number: "02",
                title: "Review your website",
                description: "We shape the design and functionality around your brief, then share it with you for feedback.",
              },
              {
                number: "03",
                title: "Prepare to go live",
                description: "After approval, we help prepare your website for launch and explain the next steps.",
              },
            ].map((step) => (
              <article key={step.number} className="rounded-2xl border border-white/10 bg-[#0B1220] p-7">
                <p className="text-sm font-bold text-orange-500">{step.number}</p>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="bg-[#0B1220] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
                Selected work
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Projects and experience.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-slate-400">
              Explore selected live projects across e-commerce, travel and
              education. Open each website to see our work in action.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.number}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#111C2D] transition hover:-translate-y-1 hover:border-orange-500/50"
              >
                <div className="flex aspect-[5/3] items-center justify-center bg-gradient-to-br from-[#172840] to-[#0B1220] p-8 text-center">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                      {project.category}
                    </p>
                    <p className="mt-4 text-3xl font-extrabold">
                      {project.name}
                    </p>
                    <p className="mt-3 text-xs tracking-widest text-slate-500">
                      DOWAMI SOLUTIONS
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold text-orange-500">
                    PROJECT {project.number}
                  </p>
                  <h3 className="mt-3 text-xl font-bold">{project.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>

                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-500 hover:text-orange-400"
                    >
                      Visit Live Website →
                    </a>
                  ) : (
                    <p className="mt-5 text-xs font-medium text-slate-500">
                      {project.status}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="border-y border-white/5 bg-[#101C2D] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Our packages
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Straightforward website pricing.
            </h2>
            <p className="mt-5 leading-7 text-slate-400">
              Choose a starting package. We&apos;ll discuss your requirements and
              provide a clear quotation.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {packages.map((item) => (
              <article
                key={item.name}
                className={`relative rounded-2xl border bg-[#111C2D] p-8 ${
                  item.popular
                    ? "border-orange-500 shadow-xl shadow-orange-500/10"
                    : "border-white/10"
                }`}
              >
                {item.popular && (
                  <span className="absolute -top-3 left-8 rounded-full bg-orange-500 px-4 py-1 text-xs font-bold">
                    MOST POPULAR
                  </span>
                )}
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="mt-3 text-sm text-slate-400">{item.description}</p>
                <p className="mt-7 text-sm text-slate-400">Starting from</p>
                <p className="mt-1 text-4xl font-extrabold">KSh {item.price}</p>

                <div className="my-7 h-px bg-white/10" />

                <ul className="space-y-4">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm text-slate-300">
                      <span className="font-bold text-orange-500">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <WhatsAppLink
                  message={`Hello Dowami Solutions, I am interested in your ${item.name} website package. Please share more details.`}
                  className={`mt-9 block rounded-lg px-5 py-3 text-center font-bold transition ${
                    item.popular
                      ? "bg-orange-500 hover:bg-orange-600"
                      : "border border-white/20 hover:border-orange-500 hover:bg-orange-500"
                  }`}
                >
                  Choose {item.name}
                </WhatsAppLink>
              </article>
            ))}
          </div>

          <p className="mt-7 text-center text-xs text-slate-500">
            Final prices depend on project scope, content, domain, hosting and additional features.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#0B1220] py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-2 lg:px-10">

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Let&apos;s work together
            </p>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Let&apos;s plan a website that works for your business.
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-slate-400">
              Tell us what you do, who your customers are and what you want
              your website to achieve. We&apos;ll discuss a practical way forward
              and provide a quotation based on your requirements.
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-xl text-orange-500">
                  ✦
                </div>
                <div>
                  <p className="font-bold">Professional service</p>
                  <p className="text-sm text-slate-400">
                    Solutions designed around your business.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-xl text-orange-500">
                  ↗
                </div>
                <div>
                  <p className="font-bold">Serving Kenya</p>
                  <p className="text-sm text-slate-400">
                    Based in Nairobi, serving businesses across Kenya.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <QuoteForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#080E18] px-6 py-9 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 font-black">
              D
            </div>
            <div>
              <p className="font-extrabold">DOWAMI SOLUTIONS</p>
              <p className="text-xs text-slate-500">
                Smart Digital Solutions for Growing Businesses.
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-500">
            © 2026 Dowami Solutions. All rights reserved.
          </p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <WhatsAppLink
        message="Hello Dowami Solutions, I would like to know more about your services."
        className="fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-2xl text-white shadow-xl transition hover:scale-110 hover:bg-green-700 sm:right-6"
      >
        ☏
      </WhatsAppLink>

    </main>
  );
}
