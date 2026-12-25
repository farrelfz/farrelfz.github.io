import { useState } from "react";
import { m } from "framer-motion";
import { profile } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/AnimationPrimitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Github, Instagram, Mail, MapPin, MessageSquare, Send, Twitter, CheckCircle2, Copy } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [mailtoOpened, setMailtoOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // We can only *offer* to open the visitor's mail client — we cannot confirm
    // delivery. So the UI says exactly that, and always provides a fallback.
    window.location.href = mailtoHref;
    setMailtoOpened(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${form.subject}\n\n${form.message}\n\n— ${form.name} (${form.email})`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-muted/20">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
          {/* Left info */}
          <div className="lg:col-span-2">
            <FadeIn delay={0.1}>
              <h2 className="h-display text-4xl sm:text-5xl text-foreground mt-2 mb-6 leading-tight">
                Let's <span className="text-accent-text">Connect</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                Open to research collaboration, educational technology projects, and science/AI education initiatives.
              </p>
            </FadeIn>

            {/* Contact details */}
            <FadeIn delay={0.3}>
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="size-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <Mail size={15} className="text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Email</div>
                    <a href={`mailto:${profile.email}`} className="text-sm font-semibold text-foreground hover:text-accent-text transition-colors">
                      {profile.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <MessageSquare size={15} className="text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">WhatsApp</div>
                    <a href={profile.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-foreground hover:text-accent-text transition-colors">
                      +62 812-9016-7472
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <MapPin size={15} className="text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Location</div>
                    <div className="text-sm font-semibold text-foreground">{profile.location}</div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Socials */}
            <FadeIn delay={0.4}>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { icon: Github, href: profile.socials.github, label: "GitHub" },
                  { icon: Twitter, href: profile.socials.twitter, label: "Twitter / X" },
                  { icon: Instagram, href: profile.socials.instagram, label: "Instagram" },
                ].map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-muted text-xs font-medium transition-all">
                    <Icon size={13} />
                    {label}
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right: form */}
          <FadeIn delay={0.2} direction="left" className="lg:col-span-3">
            <div className="p-6 sm:p-8 rounded-2xl border bg-card shadow-sm">
              {mailtoOpened ? (
                <m.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <div className="size-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                    <Mail size={28} className="text-accent-text" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">Your email app should be opening</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mb-6">
                    Nothing happened? Copy the message and send it to{" "}
                    <a href={`mailto:${profile.email}`} className="font-semibold text-accent-text hover:underline">
                      {profile.email}
                    </a>{" "}
                    from any client.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Button type="button" variant="outline" onClick={handleCopy}>
                      {copied ? <CheckCircle2 data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
                      {copied ? "Copied" : "Copy message"}
                    </Button>
                    <Button type="button" variant="ghost" onClick={() => setMailtoOpened(false)}>
                      Edit message
                    </Button>
                  </div>
                </m.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="name" className="text-xs font-semibold">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="email" className="text-xs font-semibold">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="subject" className="text-xs font-semibold">Subject</Label>
                    <Input
                      id="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Research collaboration, partnership, etc."
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="message" className="text-xs font-semibold">Message</Label>
                    <Textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project, research, or idea..."
                      className="resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    id="contact-submit"
                    className="w-full rounded-xl font-bold hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <Send />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
