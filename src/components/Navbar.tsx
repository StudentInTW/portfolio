const navItems = [
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Awards", href: "#awards" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-line bg-paper/95">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-5 sm:px-6">
        <a href="#about" className="font-serif text-lg font-semibold text-ink">
          Shih Peng Tseng
        </a>
        <div className="flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="hidden text-muted transition-colors hover:text-ink sm:inline"
            >
              {item.name}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-ink px-3 py-1 font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Résumé
          </a>
        </div>
      </div>
    </nav>
  );
}
