"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { FileDown, Home, FolderKanban, User, Award, Mail, Copy, Sun, Moon, Monitor, ExternalLink, Code2 } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/constants";
import { PROJECTS } from "@/data/projects";
import { toast } from "sonner";

const NAV_ROUTES = [
  { name: "Home", path: "/", icon: Home },
  { name: "About", path: "/about", icon: User },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Certificates", path: "/certificates", icon: Award },
  { name: "Contact", path: "/contact", icon: Mail },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    toast.success("Email copied to clipboard!");
    setOpen(false);
  };

  const handleAction = (action: () => void) => {
    action();
    setOpen(false);
  };

  const searchTerm = search.toLowerCase();
  const filteredNav = NAV_ROUTES.filter((r) => r.name.toLowerCase().includes(searchTerm));
  const filteredProjects = PROJECTS.filter((p) => p.title.toLowerCase().includes(searchTerm)).slice(0, 4);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden bg-card border-border shadow-card">
        <DialogTitle className="sr-only">Command Palette</DialogTitle>
        <div className="border-b border-border px-4 py-3">
          <input
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pages, projects, or commands..."
            className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-sm"
          />
        </div>
        
        <div className="max-h-[350px] overflow-y-auto p-2">
          {filteredNav.length > 0 && (
            <div className="mb-4">
              <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-widest">Navigation</p>
              {filteredNav.map((route) => (
                <button key={route.path} onClick={() => handleAction(() => router.push(route.path))} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground rounded-lg hover:bg-signal-soft hover:text-primary transition-colors text-left">
                  <route.icon size={16} className="text-muted-foreground" /> {route.name}
                </button>
              ))}
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div className="mb-4">
              <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-widest">Projects</p>
              {filteredProjects.map((project) => (
                <button key={project.id} onClick={() => handleAction(() => router.push(`/projects?id=${project.id}`))} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground rounded-lg hover:bg-signal-soft hover:text-primary transition-colors text-left">
                  <Code2 size={16} className="text-muted-foreground shrink-0" /> 
                  <span className="truncate">{project.title}</span>
                </button>
              ))}
            </div>
          )}
          
          <div className="mb-4">
            <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-widest">Connect & Actions</p>
            <a href={PERSONAL_INFO.github} target="_blank" onClick={() => setOpen(false)} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground rounded-lg hover:bg-signal-soft hover:text-primary transition-colors">
              <ExternalLink size={16} className="text-muted-foreground" /> GitHub
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" onClick={() => setOpen(false)} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground rounded-lg hover:bg-signal-soft hover:text-primary transition-colors">
              <ExternalLink size={16} className="text-muted-foreground" /> LinkedIn
            </a>
            <button onClick={handleCopyEmail} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground rounded-lg hover:bg-signal-soft hover:text-primary transition-colors text-left">
              <Copy size={16} className="text-muted-foreground" /> Copy Email Address
            </button>
            <a href={PERSONAL_INFO.resumeUrl} download onClick={() => setOpen(false)} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground rounded-lg hover:bg-signal-soft hover:text-primary transition-colors">
              <FileDown size={16} className="text-muted-foreground" /> Download Resume
            </a>
          </div>

          <div>
            <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-widest">Theme Preference</p>
            <button onClick={() => handleAction(() => setTheme("light"))} className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-foreground rounded-lg hover:bg-signal-soft hover:text-primary transition-colors text-left">
              <Sun size={16} className="text-muted-foreground" /> Light Mode
            </button>
            <button onClick={() => handleAction(() => setTheme("dark"))} className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-foreground rounded-lg hover:bg-signal-soft hover:text-primary transition-colors text-left">
              <Moon size={16} className="text-muted-foreground" /> Dark Mode
            </button>
            <button onClick={() => handleAction(() => setTheme("system"))} className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-foreground rounded-lg hover:bg-signal-soft hover:text-primary transition-colors text-left">
              <Monitor size={16} className="text-muted-foreground" /> System Default
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}