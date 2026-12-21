import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import ResumeActions from "@/components/ResumeActions";

export const metadata: Metadata = {
  title: "Resume — Masahisa Sekita",
  description:
    "View and download the resume of Masahisa Sekita — Full-Stack Developer specializing in AI automation, data pipelines, and cloud systems.",
};

export default function ResumePage() {
  const { personal, experience, education, skills, projects } = portfolioData;
  const featuredProjects = projects.filter(
    (p) => p.id === "digger-rick" || p.id === "course-matrix"
  );

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 md:px-10 py-10 sm:py-16 print:max-w-none print:p-0">
      <ResumeActions />

      <article className="resume-sheet bg-[#F8F5EE] border border-[#E4DECf] rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(28,25,23,0.03)] print:bg-white print:border-0 print:rounded-none print:shadow-none print:p-0">
        {/* Header */}
        <header className="text-center border-b border-[#D5CEC0] pb-4 mb-5 print:pb-2 print:mb-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1C1917] uppercase print:text-xl">
            {personal.name}
          </h1>
          <p className="font-serif italic text-sm sm:text-base text-[#57534E] mt-1 print:text-[11px] print:mt-0">
            {personal.title} | {personal.subtitle}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#57534E] print:text-[9px] print:mt-0.5 print:gap-x-2">
            <a
              href={`mailto:${personal.email}`}
              className="hover:text-[#1C1917] underline decoration-[#D5CEC0] underline-offset-2"
            >
              {personal.email}
            </a>
            <span aria-hidden="true">•</span>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1917] underline decoration-[#D5CEC0] underline-offset-2"
            >
              linkedin.com/in/masahisa-sekita
            </a>
            <span aria-hidden="true">•</span>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1917] underline decoration-[#D5CEC0] underline-offset-2"
            >
              github.com/MasahisaSekita
            </a>
            <span aria-hidden="true">•</span>
            <a
              href="https://masahisa-sekita-website.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1917] underline decoration-[#D5CEC0] underline-offset-2"
            >
              masahisasekita.com
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mb-5 print:mb-2">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#E52E1E] font-semibold border-b border-[#D5CEC0] pb-1 mb-2 print:text-[9.5px] print:pb-0.5 print:mb-1">
            Summary
          </h2>
          <p className="text-xs sm:text-[13px] text-[#292524] leading-relaxed print:text-[9px] print:leading-[1.32]">
            {personal.summary}
          </p>
        </section>

        {/* Experience */}
        <section className="mb-5 print:mb-2">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#E52E1E] font-semibold border-b border-[#D5CEC0] pb-1 mb-3 print:text-[9.5px] print:pb-0.5 print:mb-1">
            Experience
          </h2>
          <div className="space-y-4 print:space-y-1.5">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                  <div className="text-xs sm:text-sm text-[#1C1917] print:text-[10px]">
                    <span className="font-semibold">{exp.company}</span>
                    <span className="mx-1.5 text-[#78716C]">|</span>
                    <span className="italic text-[#44403C]">{exp.role}</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#57534E] print:text-[9px]">
                    {exp.period}
                    {exp.type && exp.type !== "Full-Time" && exp.type !== "Open Source"
                      ? ` (${exp.type})`
                      : ""}
                  </div>
                </div>
                <ul className="mt-1.5 space-y-1 list-disc pl-4 text-xs text-[#292524] leading-relaxed print:mt-0.5 print:space-y-0.5 print:text-[8.8px] print:leading-[1.3]">
                  {exp.achievements.map((item, aIdx) => (
                    <li key={aIdx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-5 print:mb-2">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#E52E1E] font-semibold border-b border-[#D5CEC0] pb-1 mb-2 print:text-[9.5px] print:pb-0.5 print:mb-1">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 text-xs sm:text-sm print:text-[9.8px]">
            <div>
              <span className="font-semibold text-[#1C1917]">
                {education.institution}
              </span>
              <span className="mx-1.5 text-[#78716C]">|</span>
              <span className="italic text-[#44403C]">{education.degree}</span>
            </div>
            <span className="font-mono text-[11px] text-[#57534E] print:text-[9px]">
              {education.period}
            </span>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mb-5 print:mb-2">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#E52E1E] font-semibold border-b border-[#D5CEC0] pb-1 mb-2 print:text-[9.5px] print:pb-0.5 print:mb-1">
            Technical Skills
          </h2>
          <div className="space-y-1 text-xs text-[#292524] leading-relaxed print:space-y-0.5 print:text-[8.8px] print:leading-[1.28]">
            {skills.map((group, idx) => (
              <p key={idx}>
                <span className="font-semibold text-[#1C1917]">
                  {group.category}:{" "}
                </span>
                <span>{group.skills.join(", ")}</span>
              </p>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#E52E1E] font-semibold border-b border-[#D5CEC0] pb-1 mb-3 print:text-[9.5px] print:pb-0.5 print:mb-1">
            Projects
          </h2>
          <div className="space-y-4 print:space-y-1.5">
            {featuredProjects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                  <div className="text-xs sm:text-sm text-[#1C1917] print:text-[10px]">
                    <span className="font-semibold">{project.title}</span>
                    <span className="mx-1.5 text-[#78716C]">|</span>
                    <span className="italic text-[#44403C]">
                      {project.subtitle.split(" — ")[0]}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#57534E] print:text-[9px]">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#D5CEC0] underline-offset-2 hover:text-[#1C1917]"
                      >
                        {project.githubUrl.replace("https://", "")}
                      </a>
                    )}
                    {project.liveUrl && (
                      <>
                        <span aria-hidden="true">|</span>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-[#D5CEC0] underline-offset-2 hover:text-[#1C1917]"
                        >
                          {project.liveUrl.replace("https://", "")}
                        </a>
                      </>
                    )}
                  </div>
                </div>
                <ul className="mt-1.5 space-y-1 list-disc pl-4 text-xs text-[#292524] leading-relaxed print:mt-0.5 print:space-y-0.5 print:text-[8.8px] print:leading-[1.3]">
                  {project.highlights.map((item, hIdx) => (
                    <li key={hIdx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
