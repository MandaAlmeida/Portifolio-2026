import { X, ExternalLink, Github } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";

interface Project {
  tag: string;
  title: string;
  desc: string;
  fullDesc: string;
  grad: string;
  image: string;
  linkProject: string;
  linkGithub: string;
  technologies?: string[];
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass p-0 z-50 flex flex-col">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition z-10"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="overflow-hidden rounded-t-3xl">
            {project.image && (
              <img src={project.image} alt={project.title} className="w-full h-72 object-cover" />
            )}
          </div>

          <div className="flex-1 p-8 flex flex-col gap-8">
            <div>
              <div className="text-xs uppercase tracking-widest text-neon mb-3">{project.tag}</div>

              <h2 className="text-3xl font-bold mb-6">{project.title}</h2>

              <div className="prose prose-invert max-w-none">
                {project.fullDesc.split("\n").map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm text-muted-foreground leading-relaxed mb-4 last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {project.technologies && project.technologies.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-neon mb-4">
                    Tecnologias
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-full text-xs font-medium bg-white/10 border border-white/20 hover:border-neon transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3">
                <a
                  href={project.linkProject}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg glass px-6 py-3 text-sm font-semibold hover:border-neon transition hover:bg-white/5"
                >
                  <ExternalLink className="h-4 w-4" />
                  Ver projeto
                </a>
                {project.linkGithub && (
                  <a
                    href={project.linkGithub}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg glass px-6 py-3 text-sm font-semibold hover:border-neon transition hover:bg-white/5"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
