"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, MoveUpRight } from "lucide-react";

const focusAreas = [
  {
    number: "01",
    title: "Product thinking",
    copy: "Turning complex workflows into clear journeys, interfaces, and decisions people can understand.",
  },
  {
    number: "02",
    title: "Software engineering",
    copy: "Building responsive web experiences and useful prototypes with modern frontend tools.",
  },
  {
    number: "03",
    title: "AI with boundaries",
    copy: "Exploring AI systems with explicit evidence, provenance, human review, and safety constraints.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080A0A] text-[#F4EFE5]">
      <div className="pointer-events-none fixed inset-0 opacity-60" aria-hidden="true" style={{ background: "radial-gradient(ellipse at 84% 5%, rgba(198,161,91,.16), transparent 35%), radial-gradient(ellipse at 3% 48%, rgba(198,161,91,.07), transparent 30%)" }} />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <nav className="flex items-center justify-between border-b border-white/10 py-6" aria-label="Main navigation">
          <Link href="/" className="group flex items-center gap-3" aria-label="Firaol Worku home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A15B]/50 text-sm font-semibold text-[#D8BC78]">FW</span>
            <span className="text-sm font-semibold tracking-wide text-white">Firaol Worku<span className="text-[#C6A15B]">.</span></span>
          </Link>
          <div className="hidden items-center gap-8 text-sm text-white/55 sm:flex">
            <a className="transition hover:text-[#D8BC78]" href="#work">Selected work</a>
            <a className="transition hover:text-[#D8BC78]" href="#approach">Approach</a>
            <a className="transition hover:text-[#D8BC78]" href="#about">About</a>
            <a className="transition hover:text-[#D8BC78]" href="#contact">Contact</a>
          </div>
          <a href="https://github.com/Firabo24" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-white/75 transition hover:border-[#C6A15B]/60 hover:text-white">
            GitHub <ArrowUpRight size={14} />
          </a>
        </nav>

        <header className="grid min-h-[690px] items-center gap-12 py-20 lg:grid-cols-[1.08fr_.92fr] lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#C6A15B]/25 bg-[#C6A15B]/[0.06] px-4 py-2 text-[10px] uppercase tracking-[.22em] text-[#D8BC78]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" /> Product · Technology · Digital health
            </div>
            <p className="mb-5 text-xs uppercase tracking-[.3em] text-white/35">Independent builder / Ethiopia</p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-.045em] sm:text-6xl lg:text-[5.3rem]">
              I build digital products for <span className="text-[#C6A15B]">real-world complexity.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
              I’m Firaol Worku — a product-minded technologist working across software, healthcare, and AI. I care about making complex systems useful, understandable, and trustworthy in the environments where people actually use them.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href="#work" className="inline-flex items-center gap-3 rounded-full bg-[#C6A15B] px-6 py-3.5 text-sm font-semibold text-[#090A09] transition hover:bg-[#D8BC78]">Explore selected work <ArrowDown size={16} /></a>
              <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm text-white/75 transition hover:border-white/35 hover:text-white">More about me <ArrowRight size={15} /></a>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[.18em] text-white/35">
              <span>Product exploration</span><span>Frontend engineering</span><span>Responsible AI</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -inset-5 rounded-[2.8rem] border border-[#C6A15B]/10 rotate-3" />
            <div className="relative overflow-hidden rounded-[2.4rem] border border-[#C6A15B]/25 bg-[#111312] p-5 shadow-[0_35px_100px_rgba(0,0,0,.45)] sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase tracking-[.25em] text-white/40">Featured product study</span>
                <span className="rounded-full border border-[#C6A15B]/25 bg-[#C6A15B]/10 px-3 py-1 text-[9px] uppercase tracking-wider text-[#D8BC78]">Prototype</span>
              </div>
              <div className="flex min-h-[340px] items-center justify-center py-8">
                <Image src="/images/jano-primary-dark.svg" alt="Jano Health official brand identity" width={460} height={540} priority className="h-auto max-h-[330px] w-full object-contain" />
              </div>
              <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                <div><p className="text-lg font-semibold text-white">Jano Health</p><p className="mt-1 text-xs text-white/40">Healthcare infrastructure · Product case study</p></div>
                <Link href="/work/jano-health" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C6A15B] text-[#090A09] transition hover:bg-[#D8BC78]" aria-label="Open Jano Health case study"><MoveUpRight size={18} /></Link>
              </div>
            </div>
            <p className="mt-4 text-center text-[10px] uppercase tracking-[.2em] text-white/25">Care. Connected. Intelligent. Anywhere.</p>
          </div>
        </header>

        <section id="work" className="scroll-mt-10 border-t border-white/10 py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="text-xs uppercase tracking-[.3em] text-[#C6A15B]">Selected work / 01</p><h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">A product built around continuity.</h2></div>
            <p className="max-w-lg text-sm leading-7 text-white/45">One in-depth case study, showing the problem framing, product principles, interface decisions, architecture boundaries, and current evidence level.</p>
          </div>
          <Link href="/work/jano-health" className="group mt-12 grid overflow-hidden rounded-[2rem] border border-white/10 bg-[#111312] transition hover:border-[#C6A15B]/40 lg:grid-cols-[.9fr_1.1fr]">
            <div className="flex min-h-[310px] items-center justify-center bg-[#0A0A0A] p-10">
              <Image src="/images/jano-primary-dark.svg" alt="Jano Health logo" width={420} height={500} className="h-auto max-h-[290px] w-full max-w-[300px] object-contain transition duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <div className="flex flex-wrap gap-2 text-[9px] uppercase tracking-[.18em]"><span className="rounded-full border border-[#C6A15B]/30 px-3 py-1.5 text-[#D8BC78]">Digital health</span><span className="rounded-full border border-white/10 px-3 py-1.5 text-white/45">Product design + engineering</span></div>
              <h3 className="mt-7 text-3xl font-semibold text-white sm:text-4xl">Jano Health</h3>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/55">An offline-first healthcare infrastructure prototype exploring patient identity, record continuity, synchronization, and human-reviewed decision support for low-connectivity settings.</p>
              <div className="mt-9 flex items-center justify-between border-t border-white/10 pt-5"><span className="text-xs text-white/35">Case study · Interactive prototype</span><span className="inline-flex items-center gap-2 text-sm font-medium text-[#D8BC78]">View case study <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span></div>
            </div>
          </Link>
          <p className="mt-4 text-xs leading-6 text-white/35">Status note: this is prototype work using synthetic/demo data. It is not a deployed clinical product or evidence of clinical validation.</p>
        </section>

        <section id="approach" className="scroll-mt-10 border-t border-white/10 py-24">
          <div className="max-w-2xl"><p className="text-xs uppercase tracking-[.3em] text-[#C6A15B]">How I work</p><h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Useful first. Impressive second.</h2><p className="mt-6 text-sm leading-7 text-white/50">I start by understanding the people, constraints, and risks around a problem. Then I shape the workflow, make assumptions visible, and build enough to test what matters.</p></div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {focusAreas.map((item) => <article key={item.number} className="rounded-2xl border border-white/10 bg-white/[.025] p-7 transition hover:border-[#C6A15B]/30"><span className="text-xs tracking-[.2em] text-[#C6A15B]">{item.number}</span><h3 className="mt-8 text-xl font-semibold text-white">{item.title}</h3><p className="mt-4 text-sm leading-7 text-white/45">{item.copy}</p></article>)}
          </div>
        </section>

        <section id="about" className="scroll-mt-10 grid gap-10 border-t border-white/10 py-24 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="text-xs uppercase tracking-[.3em] text-[#C6A15B]">A little about me</p><h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">Curious by nature. Grounded by purpose.</h2></div>
          <div className="max-w-3xl"><p className="text-lg leading-8 text-white/65">My background spans healthcare, business, and self-directed software development. That combination shapes the questions I ask: who needs this, what happens when the system fails, what evidence supports the output, and how do we keep people in control?</p><p className="mt-6 text-sm leading-7 text-white/45">I’m especially interested in digital health infrastructure, trustworthy AI, local-language experiences, and technology that remains useful when connectivity, devices, or resources are limited.</p><div className="mt-9 flex flex-wrap gap-2">{["Digital health","Product strategy","UI engineering","AI prototyping","System architecture","Responsible technology"].map((tag) => <span key={tag} className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/55">{tag}</span>)}</div></div>
        </section>

        <section id="contact" className="scroll-mt-10 mb-10 rounded-[2rem] border border-[#C6A15B]/25 bg-gradient-to-br from-[#C6A15B]/[.11] to-transparent p-8 sm:p-12">
          <p className="text-xs uppercase tracking-[.3em] text-[#D8BC78]">Contact</p>
          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><h2 className="max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">Have a meaningful problem worth building around?</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/50">I’m open to thoughtful conversations, collaborations, and opportunities across product, software, and responsible AI.</p></div><div className="flex flex-wrap gap-3"><a href="https://github.com/Firabo24" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-5 py-3 text-sm font-semibold text-[#090A09] transition hover:bg-[#D8BC78]"><Code2 size={16} /> GitHub</a><a href="https://www.linkedin.com/in/firaolworku" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-white/80 transition hover:border-white/50"><BriefcaseBusiness size={16} /> LinkedIn</a></div></div>
        </section>

        <footer className="flex flex-col justify-between gap-3 border-t border-white/10 py-7 text-[11px] text-white/30 sm:flex-row"><span>© {new Date().getFullYear()} Firaol Worku. Built with intent.</span><span>Product · Technology · Human-centred systems</span></footer>
      </div>
    </main>
  );
}
