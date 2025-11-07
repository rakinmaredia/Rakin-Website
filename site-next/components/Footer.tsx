export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-10 text-center text-text-secondary text-sm relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>
      <div className="container mx-auto px-5 max-w-6xl">
        <p>&copy; 2025 Rakin Maredia</p>
        <p className="mt-2 text-xs text-text-secondary">
          Built with HTML, CSS, and JavaScript.
        </p>
      </div>
    </footer>
  );
}

