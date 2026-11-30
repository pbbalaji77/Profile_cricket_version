import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

interface EducationSectionProps {
  reducedMotion: boolean;
}

export function EducationSection({ reducedMotion }: EducationSectionProps) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative flex min-h-screen items-center px-5 py-24 sm:px-10 lg:px-16 xl:px-24"
    >
      <div className="mx-auto w-full max-w-[1520px]">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-8 bg-[#ff9f43]" aria-hidden="true" />
            <h2
              id="education-heading"
              className="font-mono text-sm tracking-[0.26em] text-[#ff9f43] uppercase sm:text-base"
            >
              Scene 06 — Closing Credits Roll
            </h2>
            <span className="h-[1px] w-8 bg-[#ff9f43]" aria-hidden="true" />
          </div>

          <h3 className="mt-3 font-display text-5xl tracking-wider text-[#eef4f6] sm:text-6xl lg:text-[5rem]">
            EDUCATION &amp; CERTIFICATIONS
          </h3>
        </div>

        <div className="cinema-glass mt-10 grid gap-10 rounded-3xl p-7 text-left lg:grid-cols-2 lg:gap-12 sm:p-12">
          {/* Education Credits */}
          <div>
            <div className="flex items-center gap-2.5 font-mono text-sm tracking-[0.22em] text-[#2dd4bf] uppercase sm:text-base">
              <GraduationCap className="h-5 w-5 text-[#ff9f43]" aria-hidden="true" />
              <span>Academic Credits</span>
            </div>

            <div className="mt-5 divide-y divide-white/10">
              {PORTFOLIO_DATA.education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-lg font-semibold text-[#eef4f6] sm:text-xl">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-base text-[#98b1bc]">{edu.institution}</p>
                  </div>
                  <div className="flex items-center gap-3 sm:text-right">
                    <span className="font-mono text-sm text-[#98b1bc]">
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-[#ff9f43]/40 bg-[#ff9f43]/15 px-3.5 py-1 font-mono text-sm font-semibold text-[#ffb36b]">
                      {edu.score}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Credits */}
          <div>
            <div className="flex items-center gap-2.5 font-mono text-sm tracking-[0.22em] text-[#2dd4bf] uppercase sm:text-base">
              <Award className="h-5 w-5 text-[#ff9f43]" aria-hidden="true" />
              <span>Certifications &amp; Training</span>
            </div>

            <div className="mt-5 divide-y divide-white/10">
              {PORTFOLIO_DATA.certifications.map((cert, idx) => (
                <motion.div
                  key={`${cert.title}-${cert.issuer}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-lg font-semibold text-[#eef4f6] sm:text-xl">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-base text-[#98b1bc]">{cert.issuer}</p>
                  </div>
                  <span className="w-fit rounded-full border border-[#2dd4bf]/30 bg-[#020b0f] px-3.5 py-1 font-mono text-sm text-[#5eead4]">
                    {cert.periodOrStatus}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
