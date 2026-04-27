import Link from "next/link";
import Navbar from "../components/Navbar";

const cards = [
  {
    title: "X-ray and Document Diagnosis",
    desc: "Advanced AI-powered analysis of medical images and documents for quick and accurate diagnoses.",
    href: "/analysis",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
        <path d="M10 9H9H8" />
      </svg>
    )
  },
  {
    title: "Personalized Health Plans",
    desc: "Tailored nutrition and sleep recommendations based on your unique health profile and goals.",
    href: "/health",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 3v10" />
        <path d="M8 3v10" />
        <path d="M6 3v10" />
        <path d="M6 13v8" />
        <path d="M17 3a4 4 0 0 0-4 4v5h4" />
        <path d="M17 3v18" />
      </svg>
    )
  },
  {
    title: "Appointment Scheduling",
    desc: "Effortless booking of medical appointments with healthcare professionals at your convenience.",
    href: "/appointment",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    )
  },
  {
    title: "Mental Health Support",
    desc: "24/7 access to mental health resources, including AI-assisted counseling and professional support.",
    href: "/chatbot",
    icon: (
      <svg viewBox="0 0 24 24" className="h-12 w-12 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9.5 2a3.5 3.5 0 0 0-3.5 3.5V6a3 3 0 0 0-2 2.8 3 3 0 0 0 .9 2.2A3 3 0 0 0 4 13a3 3 0 0 0 2 2.8V16a3.5 3.5 0 0 0 6.2 2.2A3.5 3.5 0 0 0 18 16v-.2a3 3 0 0 0 2-2.8 3 3 0 0 0-.9-2.2 3 3 0 0 0 .9-2.2A3 3 0 0 0 18 6v-.5A3.5 3.5 0 0 0 14.5 2z" />
        <path d="M9 10h.01" />
        <path d="M15 10h.01" />
        <path d="M9 14h6" />
      </svg>
    )
  }
];

const whyChoose = [
  {
    title: "Comprehensive Care",
    desc: "Access a wide range of health services under one platform, from diagnostics to personalized health plans."
  },
  {
    title: "Cutting-edge Technology",
    desc: "Benefit from our state-of-the-art AI and machine learning algorithms for accurate health insights."
  },
  {
    title: "Personalized Approach",
    desc: "Receive tailored health recommendations and support based on your unique health profile and needs."
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-textMain">
      <Navbar />
      <main>
        <section className="bg-gradient-to-r from-primary via-highlight to-accent px-4 py-16 text-center text-textMain md:py-20">
          <h1 className="font-display text-3xl font-bold md:text-4xl">Welcome to MedNova AI</h1>
          <p className="mx-auto mt-2 max-w-2xl text-lg text-accent/80 md:text-xl">AI-Powered Intelligent Healthcare Assistant</p>
          <Link
            href="#services"
            className="mt-7 inline-block rounded-full bg-gradient-to-r from-primary to-accent px-9 py-2.5 text-base font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 hover:scale-105"
          >
            Explore Our Services
          </Link>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-4 py-12">
          <h2 className="mb-8 text-center font-display text-4xl font-bold text-textMain md:text-5xl">Our Key Features</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {cards.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="rounded-xl border border-primary/20 bg-card p-8 text-center shadow-lg transition-all duration-300 hover:shadow-primary/30 hover:scale-105 hover:bg-card/80"
              >
                <div className="mb-3 flex justify-center">{card.icon}</div>
                <h3 className="font-display text-lg font-semibold text-textMain">{card.title}</h3>
                <p className="mt-2 text-sm text-textSecondary">{card.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="about" className="bg-card/50 px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center font-display text-4xl font-bold text-textMain md:text-5xl">Why Choose MedNova AI?</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {whyChoose.map((item) => (
                <article key={item.title} className="rounded-lg bg-card p-5 shadow-lg border border-primary/20 transition-all duration-300 hover:border-accent/50">
                  <h3 className="text-lg font-semibold text-accent">{item.title}</h3>
                  <p className="mt-2 text-sm text-textSecondary">{item.desc}</p>                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background px-4 py-14 text-center">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-4xl font-bold text-textMain md:text-5xl">Get Started Today</h2>
            <p className="mx-auto mt-6 max-w-5xl text-base text-textSecondary">
              Experience the future of healthcare with MedNova AI. Our innovative platform combines advanced technology with personalized care to provide you with the best possible health outcomes.
            </p>
            <Link href="/signup" className="mt-7 inline-block rounded-full bg-gradient-to-r from-primary to-accent px-8 py-2.5 text-base font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-accent/50 hover:scale-105">
              Sign Up Now
            </Link>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-gradient-to-r from-primary via-highlight to-accent px-4 py-10 text-textMain">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-display text-3xl font-bold">MedNova AI</h3>
            <p className="mt-2 text-sm text-textMain/90">AI-Powered Intelligent Healthcare Assistant</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="mt-2 space-y-1 text-sm text-textMain/90">
              <li><Link href="/#services">Services</Link></li>
              <li><Link href="/#about">About Us</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
              <li><Link href="/">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Follow Us</h4>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl border-t border-textMain/20 pt-4 text-center text-lg text-textMain/90">
          © 2026 MedNova AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
