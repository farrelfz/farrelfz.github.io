import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { formatCitation, type CitationItem } from "@/lib/cite";
import { cn } from "@/lib/utils";
import { Copy, Check } from "lucide-react";
import { toast } from "sonner";

interface CiteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  citation: CitationItem | null;
}

export function CiteModal({ open, onOpenChange, citation }: CiteModalProps) {
  const [activeTab, setActiveTab] = useState<"apa" | "bibtex" | "ieee">("apa");
  const [copied, setCopied] = useState(false);

  if (!citation) return null;

  const currentText = formatCitation(citation)[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentText);
      setCopied(true);
      toast.success("Format sitasi berhasil disalin ke clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Gagal menyalin sitasi ke clipboard.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-6">
        <DialogHeader className="border-b pb-3 text-left">
          <DialogTitle className="text-lg font-bold text-foreground leading-snug">
            {citation.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Pilih format sitasi untuk dimasukkan ke dalam daftar pustaka karya ilmiah atau manajer sitasi Anda.
          </DialogDescription>
        </DialogHeader>

        {/* Tab Selection */}
        <div className="flex items-center gap-2 pt-2">
          {(["apa", "bibtex", "ieee"] as const).map((tab) => (
            <Button
              key={tab}
              variant="ghost"
              size="sm"
              aria-pressed={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold uppercase",
                activeTab === tab
                  ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground shadow-sm"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {tab}
            </Button>
          ))}
        </div>

        {/* Citation Box */}
        <div className="relative mt-2 p-4 rounded-xl border bg-muted/40 font-mono text-xs text-foreground/90 whitespace-pre-wrap leading-relaxed select-all">
          {currentText}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-[11px] text-muted-foreground">
            {activeTab === "bibtex" ? "Siap di-import ke Zotero, Mendeley, atau LaTeX" : "Format standar publikasi akademik"}
          </span>
          <Button
            onClick={handleCopy}
            className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 font-bold shadow-sm"
          >
            {copied ? <Check /> : <Copy />}
            {copied ? "Tersalin!" : "Salin Sitasi"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
