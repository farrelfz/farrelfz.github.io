import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  BookOpen,
  Code2,
  ExternalLink,
  FileText,
  FlaskConical,
  GraduationCap,
  Mail,
  MessageCircle,
  Sparkles,
  Zap,
  Github,
  Copy,
  Clock,
  Home,
} from "lucide-react";
import { toast } from "sonner";
import { projects, writings, profile } from "@/data/portfolio";
import { useTheme } from "@/hooks/useTheme";

interface CommandPaletteProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function CommandPalette({ open: controlledOpen, onOpenChange: controlledOnOpenChange }: CommandPaletteProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;
  const setIsOpen = isControlled ? controlledOnOpenChange! : setInternalOpen;

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [isOpen, setIsOpen]);

  const handleSelect = (callback: () => void) => {
    setIsOpen(false);
    callback();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success("Email disalin ke clipboard!", {
        description: profile.email,
      });
    } catch {
      toast.error("Gagal menyalin email.");
    }
  };

  return (
    <CommandDialog open={isOpen} onOpenChange={setIsOpen}>
      <CommandInput placeholder="Cari proyek, tulisan, atau perintah…" />
      <CommandList className="max-h-[380px]">
        <CommandEmpty>Tidak ditemukan hasil.</CommandEmpty>

        {/* Quick Actions */}
        <CommandGroup heading="Aksi Cepat">
          <CommandItem onSelect={() => handleSelect(() => navigate("/laboratory#physics-playground"))}>
            <Zap className="mr-2 size-4 text-muted-foreground" />
            <span>Buka lab proyektil</span>
          </CommandItem>

          <CommandItem onSelect={() => handleSelect(() => navigate("/laboratory#chaos-lab"))}>
            <FlaskConical className="mr-2 size-4 text-muted-foreground" />
            <span>Lab bandul ganda</span>
          </CommandItem>

          <CommandItem onSelect={() => handleSelect(() => toggleTheme())}>
            <Sparkles className="mr-2 size-4 text-muted-foreground" />
            <span>Ganti Tema ({isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"})</span>
            <span className="ml-auto text-xs text-muted-foreground font-mono">{isDark ? "Light" : "Dark"}</span>
          </CommandItem>

          <CommandItem onSelect={() => handleSelect(() => { void copyEmail(); })}>
            <Copy className="mr-2 size-4 text-muted-foreground" />
            <span>Salin Alamat Email</span>
            <span className="ml-auto text-xs text-muted-foreground">{profile.email}</span>
          </CommandItem>

          <CommandItem
            onSelect={() =>
              handleSelect(() => {
                window.open(profile.socials.whatsapp, "_blank", "noopener,noreferrer");
              })
            }
          >
            <MessageCircle className="mr-2 size-4 text-muted-foreground" />
            <span>Kirim Pesan WhatsApp Langsung</span>
            <ExternalLink className="ml-auto size-3 text-muted-foreground" />
          </CommandItem>

          <CommandItem
            onSelect={() =>
              handleSelect(() => {
                window.open(profile.socials.github, "_blank", "noopener,noreferrer");
              })
            }
          >
            <Github className="mr-2 size-4 text-muted-foreground" />
            <span>Buka Profil GitHub</span>
            <ExternalLink className="ml-auto size-3 text-muted-foreground" />
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Flagship Projects */}
        <CommandGroup heading="Proyek Unggulan (Flagship)">
          {projects.map((project) => (
            <CommandItem
              key={project.id}
              onSelect={() =>
                handleSelect(() => {
                  navigate(`/projects/${project.id}`);
                })
              }
            >
              <FlaskConical className="mr-2 size-4 text-muted-foreground" />
              <span>{project.title}</span>
              <span className="ml-auto text-xs text-muted-foreground font-mono">
                {project.category}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Research & Articles */}
        <CommandGroup heading="Artikel & Riset">
          {writings.map((writing) => (
            <CommandItem
              key={writing.id}
              onSelect={() =>
                handleSelect(() => {
                  navigate(`/writing/${writing.slug}`);
                })
              }
            >
              <FileText className="mr-2 size-4 text-muted-foreground" />
              <span className="truncate">{writing.title}</span>
              <span className="ml-auto text-xs text-muted-foreground whitespace-nowrap pl-2">
                {writing.readingTime}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        {/* Navigation Pages */}
        <CommandGroup heading="Navigasi Halaman">
          <CommandItem onSelect={() => handleSelect(() => navigate("/"))}>
            <Home className="mr-2 size-4 text-muted-foreground" />
            <span>Beranda</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/research"))}>
            <BookOpen className="mr-2 size-4 text-muted-foreground" />
            <span>Pilar Riset (Research Architecture)</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/projects"))}>
            <Code2 className="mr-2 size-4 text-muted-foreground" />
            <span>Semua Proyek & Eksplorasi</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/laboratory"))}>
            <FlaskConical className="mr-2 size-4 text-muted-foreground" />
            <span>Lab</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/teaching"))}>
            <BookOpen className="mr-2 size-4 text-muted-foreground" />
            <span>Teaching</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/publications"))}>
            <FileText className="mr-2 size-4 text-muted-foreground" />
            <span>Selected Works</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/experience"))}>
            <GraduationCap className="mr-2 size-4 text-muted-foreground" />
            <span>Pengalaman & Jejak Karier</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/timeline"))}>
            <Clock className="mr-2 size-4 text-muted-foreground" />
            <span>Milestones & Timeline</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/cv"))}>
            <FileText className="mr-2 size-4 text-muted-foreground" />
            <span>CV</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => navigate("/contact"))}>
            <Mail className="mr-2 size-4 text-muted-foreground" />
            <span>Hubungi Farrel</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
