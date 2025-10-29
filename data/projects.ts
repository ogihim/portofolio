export interface Project {
  id: number;
  title: string;
  description: string;
  stack: string[];
  image: string;
  link: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Plateforme e-commerce complète avec gestion des produits, panier et paiement sécurisé.",
    stack: ["React", "Node.js", "PostgreSQL", "Stripe"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
    link: "#",
    github: "https://github.com/votrecompte/ecommerce"
  },
  {
    id: 2,
    title: "Dashboard Analytique",
    description: "Dashboard interactif pour visualiser et analyser les données en temps réel.",
    stack: ["Next.js", "Python", "Power BI", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    link: "#",
    github: "https://github.com/votrecompte/dashboard"
  },
  {
    id: 3,
    title: "Application Mobile",
    description: "Application mobile cross-platform pour la gestion de tâches et productivité.",
    stack: ["React Native", "Express", "MongoDB"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
    link: "#",
    github: "https://github.com/votrecompte/mobile-app"
  },
  {
    id: 4,
    title: "API REST",
    description: "API RESTful robuste avec authentification JWT et documentation complète.",
    stack: ["Laravel", "MySQL", "Docker", "Postman"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
    link: "#",
    github: "https://github.com/votrecompte/api-rest"
  },
  {
    id: 5,
    title: "Data Pipeline",
    description: "Pipeline d'analyse de données automatisé avec visualisations interactives.",
    stack: ["Python", "Pandas", "Airflow", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    link: "#",
    github: "https://github.com/votrecompte/data-pipeline"
  },
  {
    id: 6,
    title: "Portfolio CMS",
    description: "Système de gestion de contenu personnalisé avec éditeur WYSIWYG.",
    stack: ["React", "Node.js", "MongoDB", "AWS"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    link: "#",
    github: "https://github.com/votrecompte/cms"
  }
];
