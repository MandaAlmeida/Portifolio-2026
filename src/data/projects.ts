import goldTechImage from "../assets/GoldTech.png";
import flowdeskImage from "../assets/Flowdesk.png";

export const projects = [
  {
    tag: "Freelancer",
    title: "Gold Tech Sistemas",
    desc: "Website corporativo ERP para varejo com carrossel infinito, scroll reveal e interatividade vanilla — HTML5 + CSS3 + JavaScript.",
    fullDesc:
      "Gold Tech Sistemas é um website corporativo desenvolvido para uma empresa especializada em soluções ERP para o varejo. O projeto apresenta uma interface moderna e interativa, com carrossel infinito para exibir produtos, animações de scroll reveal para melhorar a experiência do usuário, e toda a interatividade implementada com JavaScript vanilla, garantindo performance e ausência de dependências desnecessárias. O design é totalmente responsivo, funcionando perfeitamente em desktop, tablet e mobile, com uma estrutura HTML5 semântica e estilos CSS3 avançados.",
    grad: "from-amber-500/40 to-orange-500/20",
    image: goldTechImage,
    linkProject: "https://goldtechsistemas.vercel.app/",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
  },
  {
    tag: "Full Stack",
    title: "FlowDesk",
    desc: "Plataforma de gestão inteligente de projetos e tarefas — React + TypeScript + Tailwind + NestJS + Supabase.",
    fullDesc:
      "FlowDesk é uma aplicação web moderna de gerenciamento de projetos e tarefas desenvolvida com React e TypeScript. A plataforma oferece uma interface intuitiva e responsiva que permite profissionais e equipes organizarem seus projetos, acompanharem tarefas em tempo real através de um Kanban Board visual, gerenciarem rotinas automatizadas e receberem notificações inteligentes.\n\nPrincipais funcionalidades: Dashboard inteligente com estatísticas em tempo real, gerenciamento visual de projetos com 8 cores diferentes, sistema Kanban com drag-and-drop para tarefas, rotinas automatizadas com frequência configurável (Diária, Semanal, Mensal), sistema de notificações com filtros inteligentes, e configurações personalizáveis para tema, idioma e privacidade.\n\nArquitetura moderna com React hooks para state management, TypeScript para type safety em todo o projeto, Tailwind CSS para estilização responsiva, componentes modulares e reutilizáveis, e separação clara de responsabilidades. O projeto implementa padrões avançados como component composition, drag-and-drop nativo, modais inteligentes, e responsividade avançada com mobile-first approach.",
    grad: "from-green-500/40 to-emerald-500/20",
    image: flowdeskImage,
    linkProject: "https://flow-desk-nine.vercel.app/",
    linkGithub: "https://github.com/MandaAlmeida/FlowDesk",
    technologies: ["React", "TypeScript", "Tailwind CSS", "NestJS", "Supabase"],
  },
];
