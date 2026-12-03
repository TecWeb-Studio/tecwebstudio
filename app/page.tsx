"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/app/components/ui/Button";
import { Card, CardTitle, CardDescription } from "@/app/components/ui/Card";
import { Badge } from "@/app/components/ui/Badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogBody,
} from "@/app/components/ui/Dialog";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Globe,
  Code2,
  Palette,
  Zap,
  Shield,
  Cpu,
  HardDrive,
  Wrench,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

export default function Home() {
  const { t, i18n } = useTranslation();

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [portfolioIndex, setPortfolioIndex] = useState(0);
  const [portfolioSnapCount, setPortfolioSnapCount] = useState(0);
  const [serviceIndex, setServiceIndex] = useState(0);
  const [serviceSnapCount, setServiceSnapCount] = useState(0);
  const [portfolioCanPrev, setPortfolioCanPrev] = useState(false);
  const [portfolioCanNext, setPortfolioCanNext] = useState(true);
  const [servicesCanPrev, setServicesCanPrev] = useState(false);
  const [servicesCanNext, setServicesCanNext] = useState(true);
  const [scheduleCallOpen, setScheduleCallOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  // Embla Carousels
  const [servicesEmblaRef, servicesEmblaApi] = useEmblaCarousel({
    align: "center",
    skipSnaps: false,
    loop: false,
    containScroll: "trimSnaps",
  });

  const [portfolioEmblaRef, portfolioEmblaApi] = useEmblaCarousel({
    align: "center",
    skipSnaps: false,
    loop: false,
    containScroll: "trimSnaps",
  });

  useEffect(() => {
    if (!portfolioEmblaApi) return;

    const syncPortfolio = () => {
      setPortfolioIndex(portfolioEmblaApi.selectedScrollSnap());
      setPortfolioSnapCount(portfolioEmblaApi.scrollSnapList().length);
      setPortfolioCanPrev(portfolioEmblaApi.canScrollPrev());
      setPortfolioCanNext(portfolioEmblaApi.canScrollNext());
    };

    syncPortfolio();
    portfolioEmblaApi.on("select", syncPortfolio);
    portfolioEmblaApi.on("reInit", syncPortfolio);

    return () => {
      portfolioEmblaApi.off("select", syncPortfolio);
      portfolioEmblaApi.off("reInit", syncPortfolio);
    };
  }, [portfolioEmblaApi]);

  useEffect(() => {
    if (!servicesEmblaApi) return;

    const syncServices = () => {
      setServiceIndex(servicesEmblaApi.selectedScrollSnap());
      setServiceSnapCount(servicesEmblaApi.scrollSnapList().length);
      setServicesCanPrev(servicesEmblaApi.canScrollPrev());
      setServicesCanNext(servicesEmblaApi.canScrollNext());
    };

    syncServices();
    servicesEmblaApi.on("select", syncServices);
    servicesEmblaApi.on("reInit", syncServices);

    return () => {
      servicesEmblaApi.off("select", syncServices);
      servicesEmblaApi.off("reInit", syncServices);
    };
  }, [servicesEmblaApi]);

  // Section refs for smooth scrolling
  const servicesSectionRef = useRef<HTMLElement>(null);
  const portfolioSectionRef = useRef<HTMLElement>(null);
  const teamSectionRef = useRef<HTMLElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);

  // Smooth scroll handler for navigation
  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const languages = [
    { name: "English", flag: "🇬🇧", code: "en" as const },
    { name: "Italian", flag: "🇮🇹", code: "it" as const },
    { name: "German", flag: "🇩🇪", code: "de" as const },
    { name: "French", flag: "🇫🇷", code: "fr" as const },
  ];

  const handleLanguageChange = (code: "en" | "it" | "de" | "fr") => {
    void i18n.changeLanguage(code);
    window.localStorage.setItem("i18nextLng", code);
    setLanguageOpen(false);
  };

  const projects = [
    {
      id: 1,
      titleKey: "portfolio.projects.tecwebPortfolio.title",
      categories: ["management"],
      descriptionKey: "portfolio.projects.tecwebPortfolio.description",
      clientKey: "",
      image: <Code2 className="w-8 h-8" />,
      tags: ["React", "Framer Motion", "shadcn/ui"],
      results: ["Real-time data sync", "Enhanced user engagement"],
      featured: true,
      accent: "#9dffc1",
      url: "https://www.tecwebstudio.it", // Add your website URL here
      screenshot: "", // Optional: Add screenshot image URL
    },
    {
      id: 2,
      titleKey: "portfolio.projects.releviHealing.title",
      categories: ["body", "corporate"],
      descriptionKey: "portfolio.projects.releviHealing.description",
      clientKey: "",
      image: <Globe className="w-8 h-8" />,
      tags: ["Web Design", "SEO", "Responsive"],
      results: ["Improved brand presence", "Clear service navigation"],
      featured: true,
      accent: "#67e8f9",
      url: "https://relevihealing.it",
      screenshot: "",
    },
    {
      id: 3,
      titleKey: "portfolio.projects.newBodyLine.title",
      categories: ["management", "body"],
      descriptionKey: "portfolio.projects.newBodyLine.description",
      clientKey: "portfolio.projects.newBodyLine.client",
      image: <Zap className="w-8 h-8" />,
      tags: ["CMS", "MongoDB", "Real-time"],
      results: ["Increased membership sign-ups", "Streamlined class bookings"],
      featured: false,
      accent: "#fbbf24",
      url: "https://newbodyline2.it",
      screenshot: "", // Optional: Add screenshot image URL
    },
    {
      id: 4,
      titleKey: "portfolio.projects.nextHouse.title",
      categories: ["saas"],
      descriptionKey: "portfolio.projects.nextHouse.description",
      clientKey: "",
      image: <Shield className="w-8 h-8" />,
      tags: ["JS", "AI Powered"],
      results: ["Increased home efficiency", "Remote control access"],
      featured: true,
      accent: "#a7f3d0",
      url: "https://nexthousedomotica.vercel.app",
      screenshot: "", // Optional: Add screenshot image URL
    },
    {
      id: 5,
      titleKey: "portfolio.projects.utopia1.title",
      categories: ["corporate", "ecommerce"],
      descriptionKey: "portfolio.projects.utopia1.description",
      clientKey: "portfolio.projects.utopia1.client",
      image: <Palette className="w-8 h-8" />,
      tags: ["E-Commerce", "CMS", "SEO"],
      results: ["40% increase in leads", "Top 1 Google ranking"],
      featured: false,
      accent: "#c4b5fd",
      url: "https://utopia1.altervista.org/", // Add your website URL here
      screenshot: "", // Optional: Add screenshot image URL
    },
    {
      id: 6,
      titleKey: "portfolio.projects.sleepingCycles.title",
      categories: ["body"],
      descriptionKey: "portfolio.projects.sleepingCycles.description",
      clientKey: "",
      image: <Globe className="w-8 h-8" />,
      tags: ["JS", "AI Powered", "Mobile"],
      results: [""],
      featured: false,
      accent: "#f0abfc",
      url: "https://cicli-sonno.vercel.app", // Add your website URL here
      screenshot: "", // Optional: Add screenshot image URL
    },
  ];

  // const testimonials = [
  //   {
  //     id: 1,
  //     name: "Marco Rossi",
  //     role: "CEO, Fashion Boutique Milano",
  //     content:
  //       "TecWeb transformed our online presence. The website increased our sales by 350% in just 6 months!",
  //     rating: 5,
  //     image: "👨‍💼",
  //   },
  //   {
  //     id: 2,
  //     name: "Giulia Bianchi",
  //     role: "Founder, TechCorp Solutions",
  //     content:
  //       "Two talented students with professional expertise. They delivered beyond expectations.",
  //     rating: 5,
  //     image: "👩‍💼",
  //   },
  //   {
  //     id: 3,
  //     name: "Andrea Ventura",
  //     role: "Director, Consulting Firm Italia",
  //     content:
  //       "The team understood our vision perfectly and executed it flawlessly. Highly recommended!",
  //     rating: 5,
  //     image: "👨‍💼",
  //   },
  // ];

  const teamMembers = [
    {
      id: 1,
      nameKey: "team.members.stefano.name",
      subtitleKey: "team.members.stefano.subtitle",
      roleKey: "team.members.stefano.role",
      schoolKey: "team.members.stefano.school",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
      image: (
        <img
          src="https://github.com/khr0me.png"
          alt="khr0me avatar"
          className="w-18 h-18 rounded-full"
        />
      ),
      achievementKeys: [
        "team.members.stefano.achievement1",
        "team.members.stefano.achievement2",
        "team.members.stefano.achievement3",
        "team.members.stefano.achievement4",
      ],
    },
    {
      id: 2,
      nameKey: "team.members.toselli.name",
      subtitleKey: "team.members.toselli.subtitle",
      roleKey: "team.members.toselli.role",
      schoolKey: "team.members.toselli.school",
      skills: [
        "AI-Assisted Development",
        "React",
        "Next.js",
        "Automation",
        "UI/UX",
        "Framer Motion",
      ],
      image: (
        <img
          src="https://github.com/marcoice.png"
          alt="marcoice avatar"
          className="w-18 h-18 rounded-full"
        />
      ),
      achievementKeys: [
        "team.members.toselli.achievement1",
        "team.members.toselli.achievement2",
        "team.members.toselli.achievement3",
        "team.members.toselli.achievement4",
      ],
    },
  ];

  const categoryLabels: Record<string, string> = {
    all: t("portfolio.categories.all"),
    ecommerce: t("portfolio.categories.ecommerce"),
    saas: t("portfolio.categories.saas"),
    corporate: t("portfolio.categories.corporate"),
    management: t("portfolio.categories.management"),
    body: t("portfolio.categories.body"),
  };

  // Servizi Completi
  const services = [
    {
      id: 1,
      title: t("services.webDesign.title"),
      description: t("services.webDesign.description"),
      icon: <Palette className="w-7 h-7" />,
      features: [
        t("services.feature.customUI"),
        t("services.feature.responsive"),
        t("services.feature.brandStrategy"),
      ],
    },
    {
      id: 2,
      title: t("services.development.title"),
      description: t("services.development.description"),
      icon: <Code2 className="w-7 h-7" />,
      features: [
        t("services.feature.fullStack"),
        t("services.feature.performance"),
        t("services.feature.security"),
      ],
    },
    // {
    //   id: 3,
    //   title: t("services.ecommerce.title"),
    //   description: t("services.ecommerce.description"),
    //   icon: "🛒",
    //   features: [
    //     t("services.feature.paymentIntegration"),
    //     t("services.feature.inventory"),
    //     t("services.feature.analytics"),
    //   ],
    // },
    {
      id: 4,
      title: t("services.seo.title"),
      description: t("services.seo.description"),
      icon: <Zap className="w-7 h-7" />,
      features: [
        t("services.feature.seoStrategy"),
        t("services.feature.performance"),
        t("services.feature.analytics"),
      ],
    },
    {
      id: 5,
      title: t("services.mobile.title"),
      description: t("services.mobile.description"),
      icon: <Globe className="w-7 h-7" />,
      features: [
        t("services.feature.responsive"),
        t("services.feature.fastLoading"),
        t("services.feature.touchFriendly"),
      ],
    },
    {
      id: 6,
      title: t("services.support.title"),
      description: t("services.support.description"),
      icon: <Shield className="w-7 h-7" />,
      features: [
        t("services.feature.availability"),
        t("services.feature.updates"),
        t("services.feature.security"),
      ],
    },
    {
      id: 7,
      title: t("services.translations.title"),
      description: t("services.translations.description"),
      icon: <Globe className="w-7 h-7" />,
      features: [
        t("services.feature.multilingual"),
        t("services.feature.culturalAdaptation"),
        t("services.feature.seoLocalization"),
      ],
    },
    {
      id: 8,
      title: t("services.hardware.title"),
      description: t("services.hardware.description"),
      icon: <Cpu className="w-7 h-7" />,
      features: [
        t("services.feature.customBuilds"),
        t("services.feature.upgrades"),
        t("services.feature.diagnostics"),
      ],
    },
    {
      id: 9,
      title: t("services.systems.title"),
      description: t("services.systems.description"),
      icon: <HardDrive className="w-7 h-7" />,
      features: [
        t("services.feature.installation"),
        t("services.feature.backup"),
        t("services.feature.optimization"),
      ],
    },
    {
      id: 10,
      title: t("services.itSupport.title"),
      description: t("services.itSupport.description"),
      icon: <Wrench className="w-7 h-7" />,
      features: [
        t("services.feature.remoteSupport"),
        t("services.feature.troubleshooting"),
        t("services.feature.maintenance"),
      ],
    },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(selectedCategory));

  const selectCategory = useCallback(
    (category: string) => {
      setSelectedCategory(category);
      window.requestAnimationFrame(() => portfolioEmblaApi?.scrollTo(0));
    },
    [portfolioEmblaApi],
  );

  const setCardSpotlight = (event: React.MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--pointer-x",
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      `${event.clientY - bounds.top}px`,
    );
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");

    try {
      // Validate form data
      if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
        setFormStatus("error");
        setTimeout(() => setFormStatus("idle"), 3000);
        return;
      }

      // Basic email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(contactForm.email)) {
        setFormStatus("error");
        setTimeout(() => setFormStatus("idle"), 3000);
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactForm.name.trim(),
          email: contactForm.email.trim(),
          message: contactForm.message.trim(),
        }),
      });

      if (res.ok) {
        setFormStatus("success");
        setContactForm({ name: "", email: "", message: "" });
        setTimeout(() => setFormStatus("idle"), 5000);
      } else {
        setFormStatus("error");
        setTimeout(() => setFormStatus("idle"), 3000);
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 3000);
    }
  };

  return (
    <div className="site-shell w-full">
      {/* Hero Section */}
      <section className="hero-stage relative w-full overflow-hidden">
        <div className="hero-inner relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="hero-copy space-y-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="space-y-4">
                <Badge>{t("hero.badge")}</Badge>
                <motion.h1
                  className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[0.95] tracking-tight"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  {t("hero.title.part1")}{" "}
                  <span className="block text-emerald-300 mt-2">
                    {t("hero.title.part2")}
                  </span>
                </motion.h1>
              </div>

              <motion.p
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {t("hero.description")}
              </motion.p>

              <motion.div
                className="hero-actions flex flex-col sm:flex-row gap-3 pt-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto cursor-pointer"
                  onClick={() => scrollToSection(contactSectionRef)}
                >
                  {t("hero.cta.start")}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto cursor-pointer"
                  onClick={() => scrollToSection(portfolioSectionRef)}
                >
                  {t("hero.cta.viewWork")}
                </Button>
              </motion.div>

              <motion.div
                className="hero-proof-grid"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                viewport={{ once: true }}
              >
                <div>
                  <span className="hero-proof-value">Web</span>
                  <span>{t("hero.proof.web")}</span>
                </div>
                <div>
                  <span className="hero-proof-value">AI</span>
                  <span>{t("hero.proof.ai")}</span>
                </div>
                <div>
                  <span className="hero-proof-value">IT</span>
                  <span>{t("hero.proof.it")}</span>
                </div>
              </motion.div>

              {/* <motion.div
                className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="flex -space-x-3">
                  {["👨‍💼", "👩‍💼", "👨‍💻", "👩‍💻"].map((emoji, i) => (
                    <motion.div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 border-2 border-slate-900 flex items-center justify-center text-lg"
                      whileHover={{ scale: 1.1, y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {emoji}
                    </motion.div>
                  ))}
                </div>
                <p className="text-slate-400">{t("hero.trusted")}</p>
              </motion.div> */}
            </motion.div>

            <motion.div
              className="studio-panel-wrap relative hidden lg:block"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="studio-panel p-8 sm:p-10">
                <p className="text-xs uppercase tracking-[0.24em] text-emerald-300 mb-12">
                  {t("hero.studio.badge")}
                </p>
                <p className="font-display text-4xl leading-tight text-white mb-10">
                  {t("hero.studio.statement")}
                </p>
                <div className="space-y-0">
                  {[
                    { icon: <Code2 className="w-4 h-4" />, label: t("hero.studio.development") },
                    { icon: <Palette className="w-4 h-4" />, label: t("hero.studio.identity") },
                    { icon: <Zap className="w-4 h-4" />, label: t("hero.studio.performance") },
                    { icon: <Shield className="w-4 h-4" />, label: t("hero.studio.maintenance") },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 border-t border-slate-800 py-4 text-sm text-slate-300"
                    >
                      <span className="text-emerald-300">{item.icon}</span>
                      {item.label}
                    </div>
                  ))}
                </div>
                <div className="absolute -left-3 top-8 h-20 w-px bg-emerald-400"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="capability-marquee" aria-hidden="true">
        <div className="capability-marquee-track">
          {[0, 1].map((group) => (
            <div className="capability-marquee-group" key={group}>
              <span>WEB DEVELOPMENT</span><i />
              <span>AI SOLUTIONS</span><i />
              <span>PC BUILD</span><i />
              <span>IT SUPPORT</span><i />
              <span>DIGITAL AUTOMATION</span><i />
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio Section, Featured Projects */}
      <div className="section-divider mx-auto max-w-5xl"></div>
      <section
        id="portfolio-section"
        ref={portfolioSectionRef}
        className="content-section relative z-10"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="section-heading text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge className="inline-block mb-4">{t("portfolio.badge")}</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">
              {t("portfolio.title")}
            </h2>
            <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-lg">
              {t("portfolio.description")}
            </p>
          </motion.div>

          <div className="filter-rail mb-12" role="group" aria-label={t("portfolio.badge")}>
            {[
              "all",
              "ecommerce",
              "saas",
              "corporate",
              "management",
              "body",
            ].map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => selectCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className="filter-button text-xs sm:text-sm cursor-pointer"
              >
                {categoryLabels[cat as keyof typeof categoryLabels]}
              </Button>
            ))}
          </div>

          <div className="relative">
            <div className="portfolio-track" ref={portfolioEmblaRef}>
              <div className="showcase-track">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="showcase-slide cursor-pointer"
                  >
                    <Card
                      variant={project.featured ? "elevated" : "default"}
                      className="project-card group overflow-hidden relative h-full flex flex-col p-4 sm:p-6"
                      onClick={() => setSelectedProject(project)}
                      onMouseMove={setCardSpotlight}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      style={{ "--project-accent": project.accent } as React.CSSProperties}
                    >
                      <div className="project-visual">
                        <div className="project-domain">{project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>
                        <div className="project-visual-grid" />
                        <div className="project-visual-icon">{project.image}</div>
                        <button
                          className="project-open"
                          aria-label={`${t("common.yes")} ${t(project.titleKey)}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            setSelectedProject(project);
                          }}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="relative z-10 flex flex-col flex-grow select-none">
                        <div className="flex items-start justify-end mb-4">
                          {project.featured && (
                            <Badge variant="success" className="text-xs">
                              {t("portfolio.featured")}
                            </Badge>
                          )}
                        </div>

                        <CardTitle className="group-hover:text-emerald-400 transition-colors text-sm sm:text-base lg:text-base overflow-hidden text-ellipsis leading-tight line-clamp-2">
                          {t(project.titleKey)}
                        </CardTitle>

                        <p className="text-slate-300 mt-2 sm:mt-2 mb-2 sm:mb-2 flex-grow text-xs sm:text-sm line-clamp-2">
                          {t(project.descriptionKey)}
                        </p>

                        <div className="flex flex-wrap gap-1 mt-2 sm:mt-2">
                          {project.tags.map((tag, i) => (
                            <Badge
                              key={i}
                              variant="default"
                              className="text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Arrow Buttons */}
            <div className="carousel-controls">
              <button
                onClick={() => portfolioEmblaApi?.scrollPrev()}
                aria-label={t("common.previous")}
                disabled={!portfolioCanPrev}
                className="carousel-arrow"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="carousel-progress">
                <span style={{ transform: `scaleX(${portfolioSnapCount > 0 ? (portfolioIndex + 1) / portfolioSnapCount : 1})` }} />
              </div>
              <span className="carousel-count">
                {String(portfolioIndex + 1).padStart(2, "0")} / {String(portfolioSnapCount || filteredProjects.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => portfolioEmblaApi?.scrollNext()}
                aria-label={t("common.next")}
                disabled={!portfolioCanNext}
                className="carousel-arrow"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="relative z-10 py-20 border-t border-emerald-500/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="w-full lg:w-80"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-slate-800/40 border border-emerald-500/10 rounded-xl p-6 flex flex-col items-center gap-2 h-full">
                  <div className="text-3xl">{stat.icon}</div>
                  <div className="text-6xl lg:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-400">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-slate-300 text-sm uppercase tracking-wide text-center">
                    {t(stat.labelKey)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Services Section */}
      <div className="section-divider mx-auto max-w-5xl"></div>
      <section
        id="services-section"
        ref={servicesSectionRef}
        className="content-section relative z-10"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="section-heading text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge className="inline-block mb-4">{t("services.badge")}</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">
              {t("services.title")}
            </h2>
            <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-lg">
              {t("services.description")}
            </p>
          </motion.div>

          <div className="relative">
            <div className="service-track" ref={servicesEmblaRef}>
              <div className="showcase-track">
                {services.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="service-slide select-none"
                  >
                    <Card
                      variant="elevated"
                      className="service-card group h-full flex flex-col"
                      onMouseMove={setCardSpotlight}
                    >
                      <div className="service-icon">
                        {service.icon}
                      </div>
                      <CardTitle className="group-hover:text-emerald-400 transition-colors text-sm sm:text-base lg:text-lg overflow-hidden text-ellipsis leading-tight">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="mt-2 sm:mt-3 flex-grow text-xs sm:text-sm">
                        {service.description}
                      </CardDescription>
                      <div className="mt-3 sm:mt-4 flex flex-wrap gap-2">
                        {service.features.map((feature, i) => (
                          <Badge key={i} variant="info" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Arrow Buttons */}
            <div className="carousel-controls">
              <button
                onClick={() => servicesEmblaApi?.scrollPrev()}
                aria-label={t("common.previous")}
                disabled={!servicesCanPrev}
                className="carousel-arrow"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="carousel-progress">
                <span style={{ transform: `scaleX(${serviceSnapCount > 0 ? (serviceIndex + 1) / serviceSnapCount : 1})` }} />
              </div>
              <span className="carousel-count">
                {String(serviceIndex + 1).padStart(2, "0")} / {String(serviceSnapCount || services.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => servicesEmblaApi?.scrollNext()}
                aria-label={t("common.next")}
                disabled={!servicesCanNext}
                className="carousel-arrow"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <div className="section-divider mx-auto max-w-5xl"></div>
      <section
        id="team-section"
        ref={teamSectionRef}
        className="content-section relative z-10"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="section-heading text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge className="inline-block mb-4">{t("team.badge")}</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">
              {t("team.title")}
            </h2>
            <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-lg">
              {t("team.description")}
            </p>
          </motion.div>

          <div className="team-grid grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                className="team-member"
                initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card variant="glass" className="member-card">
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <div className="text-5xl sm:text-6xl flex-shrink-0 grayscale hover:grayscale-0 transition-[filter]">
                      {member.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base sm:text-xl lg:text-2xl break-words leading-snug">
                        {t(member.nameKey)}
                      </CardTitle>
                      {member.subtitleKey && (
                        <p className="text-slate-400 text-xs sm:text-sm">
                          {t(member.subtitleKey)}
                        </p>
                      )}
                      <p className="text-emerald-400 font-semibold text-xs sm:text-sm truncate">
                        {t(member.roleKey)}
                      </p>
                      <p className="text-slate-400 text-xs sm:text-sm mt-1 truncate">
                        {t(member.schoolKey)}
                      </p>

                      <div className="mt-2 sm:mt-3">
                        <p className="text-slate-300 text-xs sm:text-sm font-semibold mb-1 sm:mb-2">
                          {t("team.skills")}:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {member.skills.map((skill, i) => (
                            <Badge
                              key={i}
                              variant="info"
                              className="text-xs whitespace-nowrap"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="mt-2 sm:mt-3">
                        <p className="text-slate-300 text-xs sm:text-sm font-semibold mb-1 sm:mb-2">
                          {t("team.achievements")}:
                        </p>
                        <ul className="space-y-0.5">
                          {member.achievementKeys.map((achievementKey, i) => (
                            <li
                              key={i}
                              className="text-xs text-slate-400 truncate"
                            >
                              ✓ {t(achievementKey)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {/*<section className="relative z-10 py-24 border-t border-emerald-500/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="inline-block mb-4">
              {t("testimonials.badge")}
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              {t("testimonials.title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} variant="elevated">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{testimonial.image}</div>
                  <div>
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <p className="text-slate-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-slate-300 italic">"{testimonial.content}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* Contact Section */}
      <div className="section-divider mx-auto max-w-5xl"></div>
      <section
        id="contact-section"
        ref={contactSectionRef}
        className="content-section relative z-10"
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="section-heading text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge className="inline-block mb-4">{t("contact.badge")}</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              {t("contact.title")}
            </h2>
            <p className="text-slate-400 mt-6 text-sm sm:text-base lg:text-lg">
              {t("contact.description")}
            </p>
          </motion.div>

          <div className="contact-grid grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 mb-12">
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card variant="glass" className="contact-card h-full">
                <div className="flex flex-col justify-between h-full gap-1.5">
                  {/* REMOVE THE H-FULL TO CROP THE ITEMS */}
                  <div className="flex items-start gap-3 sm:gap-4">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div>
                      <h4 className="text-white font-bold text-sm sm:text-base">
                        {t("contact.email")}
                      </h4>
                      <p className="text-slate-400 text-xs sm:text-sm">
                        support@tecwebstudio.it
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div>
                      <h4 className="text-white font-bold text-sm sm:text-base">
                        {t("contact.phone")}
                      </h4>
                    </div>
                  </div>
                  <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-start items-start px-[38px]"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="justify-start items-start"
                      onClick={() => setScheduleCallOpen(true)}
                    >
                      {t("cta.scheduleCall")}
                    </Button>
                  </motion.div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div>
                      <h4 className="text-white font-bold text-sm sm:text-base">
                        {t("contact.linkedin")}
                      </h4>
                      <a
                        href="https://www.linkedin.com/in/tecweb-studio-174887394/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 text-xs sm:text-sm underline hover:text-slate-300"
                      >
                        {t("contact.connectWithUs")}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <Github className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div>
                      <h4 className="text-white font-bold text-sm sm:text-base">
                        {t("contact.github")}
                      </h4>
                      <div className="text-slate-400 text-xs sm:text-sm space-y-2">
                        {/* khr0me */}
                        <div className="flex items-center gap-2">
                          <img
                            src="https://github.com/khr0me.png"
                            alt="khr0me avatar"
                            className="w-6 h-6 rounded-full"
                          />
                          <a
                            href="https://github.com/khr0me"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-slate-300"
                          >
                            khr0me
                          </a>
                        </div>

                        {/* marcoice */}
                        <div className="flex items-center gap-2">
                          <img
                            src="https://github.com/marcoice.png"
                            alt="marcoice avatar"
                            className="w-6 h-6 rounded-full"
                          />
                          <a
                            href="https://github.com/marcoice"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-slate-300"
                          >
                            marcoice
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card variant="glass" className="contact-form-card h-full">
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white font-semibold mb-2 text-xs sm:text-sm">
                        {t("contact.form.name")} <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            name: e.target.value,
                          })
                        }
                        className="w-full px-3 sm:px-4 py-3 rounded-sm bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm focus:border-emerald-400 focus:outline-none transition-colors duration-200"
                        placeholder={t("contact.form.namePlaceholder")}
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2 text-xs sm:text-sm">
                        {t("contact.form.email")} <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            email: e.target.value,
                          })
                        }
                        className="w-full px-3 sm:px-4 py-3 rounded-sm bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm focus:border-emerald-400 focus:outline-none transition-colors duration-200"
                        placeholder={t("contact.form.emailPlaceholder")}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2 text-xs sm:text-sm">
                      {t("contact.form.message")} <span className="text-emerald-400">*</span>
                    </label>
                    <textarea
                      required
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          message: e.target.value,
                        })
                      }
                      className="w-full px-3 sm:px-4 py-3 rounded-sm bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm focus:border-emerald-400 focus:outline-none transition-colors duration-200 resize-none h-24 sm:h-32"
                      placeholder={t("contact.form.messagePlaceholder")}
                    ></textarea>
                  </div>

                  {formStatus === "success" && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-green-400 text-xs sm:text-sm font-semibold bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-2"
                    >
                      ✓ {t("contact.form.success")}
                    </motion.p>
                  )}
                  {formStatus === "error" && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-xs sm:text-sm font-semibold bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2"
                    >
                      ✗ {t("contact.form.error")}
                    </motion.p>
                  )}

                  <Button
                    type="submit"
                    size="md"
                    className="w-full text-sm sm:text-base"
                    isLoading={formStatus === "loading"}
                  >
                    {formStatus === "loading"
                      ? t("contact.form.sending")
                      : t("contact.form.submit")}
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="relative z-10 py-24 border-t border-emerald-500/10">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card variant="elevated" className="overflow-hidden relative">
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>

              <div className="relative z-10 text-center space-y-8">
                <h2 className="text-3xl lg:text-4xl font-bold text-white">
                  {t("cta.title")}
                </h2>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                  {t("cta.description")}
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section> */}

      {/* Footer */}
      <div className="section-divider mx-auto max-w-5xl"></div>
      <section className="footer-shell relative z-10 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-white font-bold mb-4 text-base sm:text-lg">
                TecWeb Studio
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                {t("footer.description")}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">
                {t("footer.services")}
              </h4>
              <ul className="space-y-2 text-slate-400 text-xs sm:text-sm">
                <li>
                  <a
                    href="#services-section"
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(servicesSectionRef);
                    }}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {t("footer.webDesign")}
                  </a>
                </li>
                <li>
                  <a
                    href="#services-section"
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(servicesSectionRef);
                    }}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {t("footer.development")}
                  </a>
                </li>
                <li>
                  <a
                    href="#services-section"
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(servicesSectionRef);
                    }}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {t("footer.ecommerce")}
                  </a>
                </li>
                <li>
                  <a
                    href="#services-section"
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(servicesSectionRef);
                    }}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {t("footer.seo")}
                  </a>
                </li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">
                {t("footer.company")}
              </h4>
              <ul className="space-y-2 text-slate-400 text-xs sm:text-sm">
                <li>
                  <a
                    href="#team-section"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(teamSectionRef);
                    }}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {t("footer.about")}
                  </a>
                </li>
                <li>
                  <a
                    href="#portfolio-section"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(portfolioSectionRef);
                    }}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {t("footer.portfolio")}
                  </a>
                </li>
                <li>
                  <a
                    href="#contact-section"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(contactSectionRef);
                    }}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {t("footer.contact")}
                  </a>
                </li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">
                {t("footer.connect")}
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://github.com/TecWeb-Studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-emerald-400 transition-colors text-xs sm:text-sm"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/tecweb-studio-174887394/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-emerald-400 transition-colors text-xs sm:text-sm"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>

          <div className="section-divider mb-8"></div>
          <div className="text-center text-slate-500 text-xs sm:text-sm">
            <p>{t("footer.copyright")}</p>
          </div>
        </div>
      </section>

      <div className="language-dock">
        <motion.div
          className="language-options"
          initial={false}
          animate={{
            opacity: languageOpen ? 1 : 0,
            y: languageOpen ? 0 : 14,
            scale: languageOpen ? 1 : 0.92,
            pointerEvents: languageOpen ? "auto" : "none",
          }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
          aria-hidden={!languageOpen}
        >
          <span className="language-caption">{t("language.select")}</span>
          {languages.map((lang, index) => (
                <motion.button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`language-option ${i18n.language === lang.code ? "is-active" : ""}`}
                  initial={false}
                  animate={{
                    opacity: languageOpen ? 1 : 0,
                    x: languageOpen ? 0 : 18,
                  }}
                  transition={{ delay: languageOpen ? index * 0.045 : 0 }}
                >
                  <span className="language-flag">{lang.flag}</span>
                  <span>{lang.name}</span>
                  <span className="language-code">{lang.code.toUpperCase()}</span>
                </motion.button>
          ))}
        </motion.div>
        <motion.button
          onClick={() => setLanguageOpen((open) => !open)}
          className={`language-trigger ${languageOpen ? "is-open" : ""}`}
          title={t("language.select")}
          aria-label={t("language.select")}
          aria-expanded={languageOpen}
          whileTap={{ scale: 0.94 }}
        >
          <Globe className="w-5 h-5" />
          <span>{languages.find((lang) => lang.code === i18n.language)?.code.toUpperCase() ?? "IT"}</span>
        </motion.button>
      </div>

      {/* Project Modal */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <DialogContent
          onClose={() => setSelectedProject(null)}
          className="max-w-sm"
        >
          {selectedProject && (
            <>
              {/* Project preview header */}
              <div
                className="relative overflow-hidden rounded-lg mb-5 px-5 py-5 text-center border border-[var(--line)]"
                style={{
                  background: `linear-gradient(135deg, var(--panel-bright) 50%, ${selectedProject.accent}18)`,
                }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 100%, ${selectedProject.accent}22, transparent 70%)`,
                  }}
                />
                <div className="relative">
                  <div className="text-4xl mb-2">{selectedProject.image}</div>
                  <div className="font-bold text-white text-base leading-tight">
                    {t(selectedProject.titleKey)}
                  </div>
                  <div
                    className="font-mono text-xs mt-1 tracking-tight"
                    style={{ color: selectedProject.accent, opacity: 0.7 }}
                  >
                    {selectedProject.url
                      .replace(/^https?:\/\//, "")
                      .replace(/\/$/, "")}
                  </div>
                </div>
              </div>

              <DialogBody>
                <div className="text-center space-y-5">
                  <p className="text-[var(--muted)] text-sm leading-relaxed">
                    {t("portfolio.visitQuestion", {
                      project: t(selectedProject.titleKey),
                    })}
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedProject(null)}
                      size="md"
                    >
                      {t("common.no")}
                    </Button>
                    <Button
                      onClick={() => {
                        if (selectedProject.url) {
                          window.open(
                            selectedProject.url,
                            "_blank",
                            "noopener,noreferrer",
                          );
                        }
                        setSelectedProject(null);
                      }}
                      size="md"
                      className="gap-2"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                      {t("common.yes")}
                    </Button>
                  </div>
                </div>
              </DialogBody>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Chat Widget removed */}

      {/* Schedule Call Dialog */}
      <Dialog open={scheduleCallOpen} onOpenChange={setScheduleCallOpen}>
        <DialogContent
          onClose={() => setScheduleCallOpen(false)}
          className="max-w-xs sm:max-w-sm"
        >
          <DialogHeader>
            <DialogTitle className="text-center text-lg sm:text-xl">
              {t("scheduleCall.title")}
            </DialogTitle>
          </DialogHeader>
          <DialogBody>
            <p className="text-slate-300 text-center text-sm sm:text-base">
              {t("scheduleCall.message")}
            </p>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  );
}
