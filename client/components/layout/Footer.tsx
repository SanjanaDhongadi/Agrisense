export function Footer() {
  return (
    <footer className="mt-12 border-t border-border/60 bg-white/40 dark:bg-black/30 backdrop-blur">
      <div className="container mx-auto px-4 py-8 grid gap-6 md:grid-cols-3 items-center">
        <p className="text-sm text-muted-foreground md:col-span-2">
          From data to decisions — making every acre intelligent.
        </p>
        <div className="flex items-center gap-4 justify-start md:justify-end text-sm">
          <a className="hover:text-primary" href="https://x.com" target="_blank" rel="noreferrer">X</a>
          <a className="hover:text-primary" href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-primary" href="mailto:contact@smartagrochain.ai" rel="noreferrer">Contact</a>
        </div>
      </div>
    </footer>
  );
}
