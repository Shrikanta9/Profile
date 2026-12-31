import { PROFILE } from "@/data/profile";
import ScrollReveal from "./ScrollReveal";
import {
  Mail,
  Phone,
  MapPin,
  Layers,
  Briefcase,
  FolderGit2,
  GraduationCap,
  CheckCircle2,
  Bike,
  BookOpen,
  Sprout,
  Brain,
} from "lucide-react";

export default function HomePage() {
  const hobbyIcons = [Bike, BookOpen, Sprout, Brain];

  return (
    <div className="page-shell min-h-screen text-slate-700">
      <ScrollReveal />
      {/* Top Nav */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-sm font-semibold tracking-wide text-slate-900">
            {PROFILE.name}
          </a>
          <nav className="hidden gap-6 text-sm text-slate-500 sm:flex">
            <a href="#skills" className="transition hover:text-slate-900">Skills</a>
            <a href="#experience" className="transition hover:text-slate-900">Experience</a>
            <a href="#projects" className="transition hover:text-slate-900">Projects</a>
            <a href="#hobbies" className="transition hover:text-slate-900">Hobbies</a>
            <a href="#education" className="transition hover:text-slate-900">Education</a>
            <a href="#contact" className="transition hover:text-slate-900">Contact</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-16 px-6 py-12">
        {/* Hero */}
        <section data-scroll-reveal className="card-lift flex flex-col items-start gap-8 rounded-2xl border border-slate-200 bg-white/85 p-8 shadow-xl shadow-slate-900/5 md:flex-row md:items-center">
          <div className="profile-photo-frame relative shrink-0">
            <img
              src={PROFILE.photoPath}
              alt={`${PROFILE.name} profile placeholder`}
              className="h-36 w-36 rounded-full border-[3px] border-white object-cover"
            />
          </div>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800">
              11+ Years Experience • Remote / Pune, India
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="text-base font-medium text-sky-700">{PROFILE.headline}</p>
            <div className="border-l-2 border-sky-400 pl-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Objective
              </p>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-700">
                {PROFILE.objective}
              </p>
            </div>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              {PROFILE.summary}
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sky-600" /> {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-sky-800"
              >
                <Mail className="h-4 w-4 text-sky-600" /> {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-sky-800"
              >
                <Phone className="h-4 w-4 text-sky-600" /> {PROFILE.phone}
              </a>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" data-scroll-reveal className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-sky-600" />
            <h2 className="text-2xl font-semibold text-slate-900">Core Technical Skills</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {PROFILE.skillGroups.map((group) => (
              <div
                key={group.category}
                data-scroll-reveal
                className="card-lift rounded-xl border border-slate-200 bg-white/85 p-5"
              >
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-sky-800">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" data-scroll-reveal className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-sky-600" />
            <h2 className="text-2xl font-semibold text-slate-900">Professional Experience</h2>
          </div>
          <div className="space-y-4">
            {PROFILE.experience.map((exp) => (
              <article
                key={`${exp.title}-${exp.company}`}
                data-scroll-reveal
                className="card-lift rounded-xl border border-slate-200 bg-white/85 p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{exp.title}</h3>
                    <p className="text-sm text-sky-800">{exp.company}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" data-scroll-reveal className="space-y-6">
          <div className="flex items-center gap-2.5">
            <FolderGit2 className="h-5 w-5 text-sky-600" />
            <h2 className="text-2xl font-semibold text-slate-900">Project Experience</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {PROFILE.projects.map((project) => (
              <article
                key={project.title}
                data-scroll-reveal
                className="card-lift flex flex-col justify-between rounded-xl border border-slate-200 bg-white/85 p-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
                    <span className="rounded-md border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs text-sky-800">
                      {project.roleBadge}
                    </span>
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {project.clientOrDomain}
                  </p>
                  <p className="text-sm text-slate-600">{project.summary}</p>
                  <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600">
                    {project.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200 pt-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Strengths & Education */}
        <section id="education" className="grid gap-6 md:grid-cols-2">
          <div data-scroll-reveal className="card-lift rounded-xl border border-slate-200 bg-white/85 p-6">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">
              Leadership & Delivery Strengths
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {PROFILE.strengths.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-scroll-reveal className="card-lift rounded-xl border border-slate-200 bg-white/85 p-6">
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-sky-600" />
              <h2 className="text-xl font-semibold text-slate-900">Education & Certifications</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              {PROFILE.education.map((ed) => (
                <li
                  key={ed.credential}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <span className="font-medium text-slate-900">{ed.credential}</span>
                  <span className="text-sky-800">{ed.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Hobbies */}
        <section id="hobbies" data-scroll-reveal className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Sprout className="h-5 w-5 text-sky-600" />
            <h2 className="text-2xl font-semibold text-slate-900">Hobbies & Interests</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.hobbies.map((hobby, index) => {
              const HobbyIcon = hobbyIcons[index];
              return (
                <article
                  key={hobby.title}
                  data-scroll-reveal
                  className="card-lift rounded-xl border border-slate-200 bg-white/85 p-5 text-center"
                >
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-sky-200 bg-sky-50">
                    <HobbyIcon className="h-5 w-5 text-sky-700" />
                  </div>
                  <h3 className="font-semibold text-slate-900">{hobby.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {hobby.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          data-scroll-reveal
          className="card-lift rounded-2xl border border-slate-200 bg-white/85 p-8 text-center shadow-xl shadow-slate-900/5"
        >
          <h2 className="text-2xl font-semibold text-slate-900">Get in Touch</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            Open to Lead / Staff Full-Stack roles, architecture consulting, and remote contract engagements.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-sky-700"
            >
              Email {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Call {PROFILE.phone}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
