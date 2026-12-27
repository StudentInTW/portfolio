const links = [
  { label: "GitHub", href: "https://github.com/StudentInTW" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zheng-harry-5b3894278/",
  },
  { label: "Email", href: "mailto:p921126@gmail.com" },
  { label: "Résumé (PDF)", href: "/resume.pdf" },
];

export default function Hero() {
  return (
    <section id="about" className="pb-14 pt-14 sm:pt-20">
      <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:gap-12">
        <div className="flex-1">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Shih Peng Tseng
          </h1>
          <p className="mt-3 text-muted">
            M.S. student in Electrical Engineering, National Cheng Kung
            University (NCKU), Taiwan
          </p>

          <div className="mt-8 space-y-4 text-[17px] leading-relaxed">
            <p>
              I build computer-vision systems that run on small, low-power
              hardware. I was the technical lead of{" "}
              <a href="#projects" className="text-link">
                FirstGlance
              </a>
              , an edge-AI airway watch for postpartum nurseries that won the
              Battlefield Lightning track of the ASUS UGen AI League 2026.
            </p>
            <p>
              My graduate research with Prof. Pau-Choo Chung is real-time
              cervical cancer detection with deep learning. Before that I
              studied Computer Science at NCKU and interned as an AI
              application engineer at the Institute for Information Industry.
            </p>
            <p>I am looking for AI and software engineering internships.</p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") || link.href.endsWith(".pdf") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/headshot.jpg"
          alt="Shih Peng Tseng"
          width={260}
          height={260}
          className="h-28 w-28 rounded-sm object-cover sm:h-36 sm:w-36"
        />
      </div>
    </section>
  );
}
