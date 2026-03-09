import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Handshake,
  Linkedin,
  Mail,
  Menu,
  Quote,
  Settings2,
  TrendingUp,
  Twitter,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  type Variants,
  motion,
  useInView,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  email: string;
  message: string;
}

// ─── Fade-in section wrapper ─────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Stagger container ────────────────────────────────────────────────────────

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65 },
  },
};

// ─── Navigation ───────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-card"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-18 flex items-center justify-between py-4">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-sm bg-gold flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg leading-none">
                S
              </span>
            </div>
            <span className="font-display font-semibold text-lg text-foreground tracking-tight">
              Sreesuriyan
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="font-body text-sm font-medium text-muted-foreground hover:text-gold transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <Button
              size="sm"
              className="ml-2 bg-gold text-primary-foreground hover:bg-gold/90 font-body font-medium text-sm px-5"
              onClick={() => handleNavClick("#contact")}
            >
              Get In Touch
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-foreground hover:text-gold transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[65px] left-0 right-0 z-40 bg-background/98 backdrop-blur-md border-b border-border md:hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="font-body text-base font-medium text-foreground hover:text-gold transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="bg-gold text-primary-foreground hover:bg-gold/90 font-body font-medium w-full mt-2"
                onClick={() => handleNavClick("#contact")}
              >
                Get In Touch
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
  const handleScrollDown = () => {
    const about = document.querySelector("#about");
    if (about) about.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1600x900.jpg')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />
      {/* Decorative gold line */}
      <div className="absolute top-0 right-0 w-[40vw] h-px gold-line opacity-60" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-px gold-line opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-px bg-gold" />
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Business Consulting & Advisory
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.35,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight text-foreground mb-6"
          >
            Driving <span className="text-gold italic">Growth.</span>
            <br />
            Delivering{" "}
            <span className="relative inline-block">
              Results.
              <span className="absolute bottom-1 left-0 w-full h-[3px] gold-line opacity-80 rounded-full" />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="font-body text-lg text-muted-foreground leading-relaxed max-w-xl mb-10"
          >
            We partner with ambitious businesses to unlock their full potential
            — combining strategic insight, digital innovation, and operational
            excellence to turn vision into measurable impact.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              size="lg"
              className="bg-gold text-primary-foreground hover:bg-gold/90 font-body font-semibold text-base px-8 h-13 group"
              onClick={() => {
                const contact = document.querySelector("#contact");
                if (contact) contact.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get In Touch
              <ArrowRight
                size={18}
                className="ml-2 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border/60 text-foreground hover:border-gold hover:text-gold font-body font-medium text-base px-8 h-13 bg-transparent"
              onClick={() => {
                const services = document.querySelector("#services");
                if (services) services.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Services
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-wrap gap-10 mt-16 pt-10 border-t border-border/30"
          >
            {[
              { value: "150+", label: "Projects Delivered" },
              { value: "12+", label: "Years Experience" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display font-bold text-3xl text-gold">
                  {stat.value}
                </div>
                <div className="font-body text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        onClick={handleScrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-gold transition-colors flex flex-col items-center gap-2"
        aria-label="Scroll down"
      >
        <span className="font-body text-xs uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}

// ─── About Section ─────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" className="py-28 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image column */}
          <FadeIn className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Gold border frame — offset */}
              <div className="absolute -top-5 -left-5 w-full h-full border border-gold/30 rounded-sm z-0" />
              <div className="relative z-10 overflow-hidden rounded-sm shadow-card">
                <img
                  src="/assets/generated/about-team.dim_800x600.jpg"
                  alt="Sreesuriyan consulting team"
                  className="w-full object-cover aspect-[4/3] transition-transform duration-700 hover:scale-105"
                />
                {/* Gold corner accent */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-surface-1 border border-gold/40 rounded-sm px-5 py-4 shadow-gold z-20">
                <div className="font-display font-bold text-2xl text-gold">
                  12+
                </div>
                <div className="font-body text-xs text-muted-foreground mt-0.5">
                  Years of Excellence
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Text column */}
          <FadeIn delay={0.15} className="order-1 lg:order-2">
            {/* Section label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-gold" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                About Us
              </span>
            </div>

            <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground leading-tight mb-6">
              Strategic Thinking,{" "}
              <span className="text-gold italic">Real Impact.</span>
            </h2>

            <div className="space-y-4 text-muted-foreground font-body text-base leading-relaxed">
              <p>
                Sreesuriyan Business is a premier consulting and advisory firm
                dedicated to helping organizations navigate complex challenges
                and capture meaningful growth opportunities. We bring together
                deep domain expertise and innovative methodologies to craft
                solutions that deliver lasting, measurable results.
              </p>
              <p>
                Founded on principles of integrity, rigorous analysis, and
                client-first thinking, we have partnered with businesses across
                industries — from high-growth startups to established
                enterprises — guiding them through digital transformation,
                market expansion, and operational reinvention.
              </p>
            </div>

            {/* Value pillars */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                "Data-Driven Strategy",
                "Client-First Philosophy",
                "Proven Methodologies",
                "Transparent Partnership",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={16}
                    className="text-gold mt-0.5 shrink-0"
                  />
                  <span className="font-body text-sm text-foreground">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button
                size="lg"
                className="bg-gold text-primary-foreground hover:bg-gold/90 font-body font-semibold group"
                onClick={() => {
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Work With Us
                <ArrowRight
                  size={16}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: TrendingUp,
    title: "Strategy Consulting",
    description:
      "We help leadership teams define ambitious goals and build roadmaps to achieve them. From competitive analysis to go-to-market strategy, we translate insight into decisive action.",
    highlight: "Growth & Vision",
  },
  {
    icon: Cpu,
    title: "Digital Transformation",
    description:
      "Guide your organization through technology-driven change. We design and implement digital strategies that modernize operations, enhance customer experience, and build future-ready capabilities.",
    highlight: "Technology & Innovation",
  },
  {
    icon: Handshake,
    title: "Business Development",
    description:
      "Unlock new revenue streams and strategic partnerships. We identify market opportunities, structure deals, and support expansion into new verticals with confidence and precision.",
    highlight: "Expansion & Partnerships",
  },
  {
    icon: Settings2,
    title: "Operations Optimization",
    description:
      "Streamline processes, reduce waste, and elevate performance across your entire value chain. Our operations experts deliver efficiency improvements with tangible bottom-line impact.",
    highlight: "Efficiency & Excellence",
  },
];

function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-28 lg:py-36 bg-surface-1">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <FadeIn className="text-center mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-gold" />
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              What We Do
            </span>
            <div className="w-8 h-px bg-gold" />
          </div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground leading-tight">
            Services Built for{" "}
            <span className="text-gold italic">Your Growth</span>
          </h2>
          <p className="font-body text-muted-foreground text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Comprehensive consulting solutions tailored to the unique challenges
            and ambitions of your business.
          </p>
        </FadeIn>

        {/* Cards grid */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.title}
              variants={staggerItem}
              className="card-hover group bg-background border border-border rounded-sm p-7 flex flex-col gap-5 relative overflow-hidden"
            >
              {/* Gold top accent that grows on hover */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="w-12 h-12 rounded-sm bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                <service.icon size={22} className="text-gold" />
              </div>

              <div>
                <div className="font-body text-xs uppercase tracking-widest text-gold/70 mb-2">
                  {service.highlight}
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-border/50">
                <span className="font-body text-xs text-gold flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-200">
                  Learn More <ArrowRight size={12} />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Testimonials Section ─────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    quote:
      "Sreesuriyan completely transformed how we approach strategy. Their team's ability to distill complex market dynamics into clear, actionable priorities was extraordinary. We saw a 40% improvement in operational efficiency within six months.",
    name: "Aditya Rajan",
    title: "CEO, Meridian Ventures",
    initials: "AR",
  },
  {
    quote:
      "The digital transformation program they designed for us was exactly what we needed. They didn't just advise — they were in the trenches with us every step of the way. The results have exceeded every expectation we had.",
    name: "Priya Krishnaswamy",
    title: "COO, Luminary FinTech",
    initials: "PK",
  },
  {
    quote:
      "Working with Sreesuriyan on our business development strategy opened doors we didn't know existed. Their network, analytical rigor, and genuine commitment to our success make them an invaluable partner.",
    name: "Michael Torres",
    title: "Founder, NovaBridge Solutions",
    initials: "MT",
  },
];

function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="testimonials"
      className="py-28 lg:py-36 bg-background overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <FadeIn className="text-center mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-gold" />
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Client Stories
            </span>
            <div className="w-8 h-px bg-gold" />
          </div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground leading-tight">
            Trusted by <span className="text-gold italic">Leaders</span>
          </h2>
          <p className="font-body text-muted-foreground text-base mt-4 max-w-lg mx-auto">
            Our results speak through the voices of those who have experienced
            them firsthand.
          </p>
        </FadeIn>

        {/* Testimonial cards */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              variants={staggerItem}
              className={`relative bg-surface-1 border border-border rounded-sm p-8 flex flex-col gap-6 card-hover ${
                i === 1 ? "md:mt-8" : ""
              }`}
            >
              <Quote
                size={32}
                className="text-gold/40 absolute top-7 right-7"
              />

              <p className="font-body text-sm text-muted-foreground leading-relaxed italic relative z-10">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-border/50 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0">
                  <span className="font-display font-bold text-sm text-gold">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <div className="font-body font-semibold text-sm text-foreground">
                    {t.name}
                  </div>
                  <div className="font-body text-xs text-muted-foreground">
                    {t.title}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact Section ─────────────────────────────────────────────────────────

function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  return (
    <section
      id="contact"
      className="py-28 lg:py-36 bg-surface-1 relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/3 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: copy */}
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-gold" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Contact Us
              </span>
            </div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground leading-tight mb-6">
              Let's Start a{" "}
              <span className="text-gold italic">Conversation.</span>
            </h2>
            <p className="font-body text-muted-foreground text-base leading-relaxed mb-10">
              Ready to transform your business? Reach out and tell us about your
              challenges and goals. We'll respond within one business day to
              explore how we can help.
            </p>

            {/* Contact details */}
            <div className="space-y-5">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "hello@sreesuriyan.com",
                  href: "mailto:hello@sreesuriyan.com",
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  value: "/in/sreesuriyan",
                  href: "https://linkedin.com",
                },
                {
                  icon: Twitter,
                  label: "Twitter / X",
                  value: "@sreesuriyan",
                  href: "https://twitter.com",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-sm bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <item.icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-body text-xs uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </div>
                    <div className="font-body text-sm text-foreground group-hover:text-gold transition-colors">
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Right: form */}
          <FadeIn delay={0.15}>
            <div className="bg-background border border-border rounded-sm p-8 lg:p-10 shadow-card">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12 gap-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center">
                      <CheckCircle2 size={32} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-2xl text-foreground mb-2">
                        Message Sent!
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        Thank you for reaching out. We'll be in touch within one
                        business day.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2 border-gold/40 text-gold hover:bg-gold/10 hover:border-gold font-body"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: "", email: "", message: "" });
                      }}
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    noValidate
                  >
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="font-body text-sm font-medium text-foreground"
                      >
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange("name")}
                        autoComplete="name"
                        className="bg-surface-2 border-border focus:border-gold focus:ring-gold/20 font-body placeholder:text-muted-foreground/50 h-11"
                      />
                      {errors.name && (
                        <p className="text-destructive text-xs font-body">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="font-body text-sm font-medium text-foreground"
                      >
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={handleChange("email")}
                        autoComplete="email"
                        className="bg-surface-2 border-border focus:border-gold focus:ring-gold/20 font-body placeholder:text-muted-foreground/50 h-11"
                      />
                      {errors.email && (
                        <p className="text-destructive text-xs font-body">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="font-body text-sm font-medium text-foreground"
                      >
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your business challenge or goal..."
                        value={form.message}
                        onChange={handleChange("message")}
                        rows={5}
                        className="bg-surface-2 border-border focus:border-gold focus:ring-gold/20 font-body placeholder:text-muted-foreground/50 resize-none"
                      />
                      {errors.message && (
                        <p className="text-destructive text-xs font-body">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={loading}
                      className="w-full bg-gold text-primary-foreground hover:bg-gold/90 font-body font-semibold text-base h-12 group"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <svg
                            className="animate-spin h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Sending…
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Send Message
                          <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-gold flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-base leading-none">
                S
              </span>
            </div>
            <span className="font-display font-semibold text-base text-foreground">
              Sreesuriyan Business
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className="font-body text-xs text-muted-foreground hover:text-gold transition-colors uppercase tracking-widest"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-sm bg-surface-1 border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-all duration-200"
            >
              <Linkedin size={15} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              className="w-9 h-9 rounded-sm bg-surface-1 border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-all duration-200"
            >
              <Twitter size={15} />
            </a>
            <a
              href="mailto:hello@sreesuriyan.com"
              aria-label="Email"
              className="w-9 h-9 rounded-sm bg-surface-1 border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-all duration-200"
            >
              <Mail size={15} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-body text-muted-foreground">
          <span>© {year} Sreesuriyan Business. All rights reserved.</span>
          <span>
            Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
