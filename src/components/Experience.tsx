type Entry = {
  role: string;
  org: string;
  period: string;
  detail?: string;
};

const experience: Entry[] = [
  {
    role: "AI Application Engineer Intern",
    org: "Institute for Information Industry (III), iSTAR Program",
    period: "Jul – Aug 2026",
    detail:
      "Built real-time assembly-step anomaly detection for an electronics manufacturer's plant in Vietnam, checking a 3-step screw-fastening procedure from live camera feeds. Moved inference to CPU with OpenVINO, frame skipping and threaded capture, raising throughput about 3× (~10 to 30+ FPS) at the same accuracy. 1st place of 60 teams in the program's project competition.",
  },
];

const education: Entry[] = [
  {
    role: "M.S. in Electrical Engineering",
    org: "National Cheng Kung University",
    period: "2026 – expected 2029",
    detail:
      "Advisor: Prof. Pau-Choo Chung. Research: real-time cervical cancer detection with deep learning.",
  },
  {
    role: "B.S. in Computer Science and Information Engineering",
    org: "National Cheng Kung University",
    period: "2022 – 2026",
    detail: "GPA 3.78 / 4.3.",
  },
];

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="space-y-7">
      {entries.map((e) => (
        <li key={e.role + e.period}>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <h3 className="font-medium text-ink">{e.role}</h3>
            <span className="shrink-0 font-mono text-xs text-muted">
              {e.period}
            </span>
          </div>
          <p className="text-[15px] text-muted">{e.org}</p>
          {e.detail && (
            <p className="mt-2 text-[15px] leading-relaxed">{e.detail}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-14">
      <h2 className="mb-8 font-serif text-2xl font-semibold text-ink">
        Experience
      </h2>
      <EntryList entries={experience} />

      <h2 className="mb-8 mt-14 font-serif text-2xl font-semibold text-ink">
        Education
      </h2>
      <EntryList entries={education} />
    </section>
  );
}
