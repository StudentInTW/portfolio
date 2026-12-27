export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="flex items-center justify-between gap-6">
        <p>© {new Date().getFullYear()} Shih Peng Tseng</p>
        <a href="#about" className="transition-colors hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
