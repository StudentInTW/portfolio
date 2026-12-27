const links = [
  { label: "GitHub", href: "https://github.com/StudentInTW" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zheng-harry-5b3894278/",
  },
  { label: "Résumé (PDF)", href: "/resume.pdf" },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-14">
      <h2 className="mb-6 font-serif text-2xl font-semibold text-ink">
        Contact
      </h2>
      <p className="text-[17px] leading-relaxed">
        The best way to reach me is email:{" "}
        <a href="mailto:p921126@gmail.com" className="text-link">
          p921126@gmail.com
        </a>
        . I am based in Tainan, Taiwan.
      </p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
