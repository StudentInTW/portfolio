// Kept in step with the Skills section of the résumé.
const groups = [
  {
    label: "Programming",
    items: "Python, C/C++, JavaScript/TypeScript, MATLAB",
  },
  {
    label: "ML & computer vision",
    items:
      "PyTorch, pose estimation (RTMO), face detection (YuNet, RetinaFace), nnU-Net, diffusion models, reinforcement learning",
  },
  {
    label: "Edge AI",
    items:
      "Hailo-10H NPU (HEF compilation, quantization-aware training), OpenVINO, ONNX Runtime, multi-stream inference",
  },
  {
    label: "LLM & web",
    items:
      "OpenAI API, RAG, vision-language models; React, Next.js, Node.js, Express, MongoDB",
  },
  {
    label: "Languages",
    items: "Mandarin (native), English (fluent; TOEIC Listening & Reading 845)",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line py-14">
      <h2 className="mb-8 font-serif text-2xl font-semibold text-ink">
        Skills
      </h2>
      <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
        {groups.map((g) => (
          <div key={g.label} className="contents">
            <dt className="text-[15px] font-medium text-ink">{g.label}</dt>
            <dd className="mb-2 text-[15px] leading-relaxed sm:mb-0">
              {g.items}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
