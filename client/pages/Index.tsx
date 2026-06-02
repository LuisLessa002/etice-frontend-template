import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import {
  Users,
  Plug,
  ShieldCheck,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
] as const;

const HERO_FEATURES = [
  {
    icon: Users,
    title: "Trabalhe Junto",
    subtitle:
      "Todos os gestores analisam dados e tomam decisões com IA",
  },
  {
    icon: Plug,
    title: "Conecta-se aos Sistemas",
    subtitle:
      "Integre bases de dados legadas e APIs sem complexidade",
  },
  {
    icon: ShieldCheck,
    title: "Entregue com Confiança",
    subtitle:
      "Resultados auditáveis e rastreáveis para toda a equipe",
  },
] as const;

const DASHBOARD_PREVIEW_URL =
  "https://api.builder.io/api/v1/image/assets/TEMP/a250751a9e1fd5ff09de28b7473e5022f896e6d2?width=1560";

function LandingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-y border-[#333333] bg-black/30 backdrop-blur-[10px]">
      <nav
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Navegação principal"
      >
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-white sm:text-2xl"
        >
          ETICE.IA
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <NavLink href={href}>{label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/dashboard"
            className="rounded-lg border border-white px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Entrar
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-white md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" strokeWidth={1.75} />
          ) : (
            <Menu className="h-6 w-6" strokeWidth={1.75} />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-[#333333] bg-black/90 px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <NavLink
                  href={href}
                  className="block py-2 text-base"
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/dashboard"
                className="inline-flex w-full justify-center rounded-lg border border-white px-5 py-2.5 text-sm font-medium text-white"
                onClick={() => setMobileOpen(false)}
              >
                Entrar
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const base =
    "text-sm font-medium text-white/80 transition-colors hover:text-white";

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cn(base, className)} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={cn(base, className)} onClick={onClick}>
      {children}
    </a>
  );
}

function HeroSection() {
  return (
    <section className="flex min-h-[calc(100vh-4rem)] flex-col bg-black">
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        {/* Topo: tagline, título, CTAs */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="relative mb-6 inline-flex">
            <span
              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#2FFFFF] to-[#18B4F4] opacity-40 blur-sm"
              aria-hidden
            />
            <span className="rounded-full border border-brand/40 bg-white/5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand sm:text-xs">
              Inteligência Artificial para Gestão Pública
            </span>
          </div>

          <h1 className="max-w-3xl font-poppins text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.25rem] xl:leading-[1.15]">
            A IA Parceira dos Gestores da ETICE
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Faça perguntas sobre contratos e dados financeiros. Nossa IA
            responde com base na sua base de dados, transformando informações
            complexas em insights precisos.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90 sm:text-base"
            >
              Acessar Dashboard
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <a
              href="#funcionalidades"
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5 sm:text-base"
            >
              Saiba Mais
            </a>
          </div>
        </div>

        {/* Base: mini-cards + preview do dashboard */}
        <div className="mt-14 grid flex-1 items-end gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col gap-4">
            {HERO_FEATURES.map(({ icon: Icon, title, subtitle }) => (
              <article
                key={title}
                className="flex gap-4 rounded-lg bg-[#202323] p-4 sm:p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-white sm:text-lg">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">
                    {subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-end justify-center lg:justify-end">
            <div className="w-full overflow-hidden rounded-xl border border-[#3C3C3C] shadow-2xl shadow-black/50">
              <img
                src={DASHBOARD_PREVIEW_URL}
                alt="Pré-visualização do dashboard ETICE.IA com análises contratuais e financeiras"
                className="h-auto w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Index() {
  return (
    <div className="min-h-screen bg-black text-white">
      <LandingNavbar />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}
