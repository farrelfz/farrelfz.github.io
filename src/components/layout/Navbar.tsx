import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { m, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, Atom, Search, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { navigation } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (y) => {
    const diff = y - lastY.current;
    setHidden(diff > 0 && y > 120);
    setScrolled(y > 20);
    lastY.current = y;
  });

  // Hash ikut berubah saat tautan seksi ditekan di rute yang sama (mis. / → /#about);
  // tanpa itu drawer tetap terbuka menutupi seksi tujuan.
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  const isActive = (href: string) =>
    href.startsWith("/#") ? false : location.pathname.startsWith(href);
  const shortcutLabel = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K";

  return (
    <>
      <m.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          "no-print fixed top-0 left-0 right-0 z-50 transition-all duration-500 focus-within:!transform-none",
          scrolled
            ? "glass border-b py-3 shadow-sm"
            : "bg-transparent border-b border-transparent py-5"
        )}
      >
        <div className="container-max flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center size-8 rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent to-[hsl(217_91%_60%)] opacity-90 group-hover:opacity-100 transition-opacity" />
              <Atom size={16} className="relative z-10 text-white" strokeWidth={2} />
            </div>
            <span className="text-sm font-bold tracking-tight text-foreground">Farrel Dava</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive(item.href)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                )}
              >
                {isActive(item.href) && (
                  <m.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg bg-muted"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* CTA & Search & Theme */}
          <div className="hidden lg:flex items-center gap-2">
            <ThemeToggle />

            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-xl bg-card/70 hover:bg-muted hover:text-foreground shadow-sm"
            >
              <Link to="/cv">
                <FileText />
                CV
              </Link>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setPaletteOpen(true)}
              className="rounded-xl bg-card/70 hover:bg-muted hover:text-foreground font-medium text-muted-foreground shadow-sm"
              title={`Cari (${shortcutLabel})`}
              aria-label="Cari riset atau proyek"
            >
              <Search />
              <span>Cari</span>
              <kbd className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-muted text-muted-foreground border border-border/80">
                {shortcutLabel}
              </kbd>
            </Button>

            <Button
              asChild
              size="sm"
              className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-sm"
            >
              <Link to="/contact">Hubungi saya</Link>
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-1.5">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setPaletteOpen(true)}
              className="size-11 rounded-lg border bg-card hover:bg-muted"
              aria-label={`Cari (${shortcutLabel})`}
            >
              <Search />
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 lg:hidden rounded-lg bg-muted/80 hover:bg-muted"
                  aria-label="Toggle menu"
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 pt-20 pb-8 flex flex-col">
                <SheetHeader>
                  <SheetTitle className="sr-only">Navigasi</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1">
                  {navigation.map((item, i) => (
                    <m.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 + 0.1 }}
                    >
                      <Link
                        to={item.href}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                          isActive(item.href)
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                        )}
                      >
                        {item.label}
                      </Link>
                    </m.div>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-2">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full"
                  >
                    <Link to="/cv">
                      <FileText />
                      CV
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    <Link to="/contact">Hubungi saya</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </m.header>

      {/* Global Command Palette */}
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  );
}