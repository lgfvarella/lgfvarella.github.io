/**
 * textos, links, habilidades, projetos em destaque e formação.
 */

export interface SocialLink {
  label: string;
  url: string;
  icon: string; // classe do bootstrap-icons
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface FeaturedProject {
  repo: string; // nome do repositório no GitHub
  title: string;
  description: string;
  tags: string[];
  image?: string;
  demo?: string;
}

export interface EducationItem {
  period: string;
  title: string;
  subtitle: string;
  link?: { label: string; url: string };
}

export const GITHUB_USER = 'lgfvarella';

export const PROFILE = {
  name: 'Luis Varella',
  fullName: 'Luis Gusstavo Fé Varella',
  role: 'Engenheiro de Software',
  tagline:
    'Projeto e construo software de ponta a ponta — de APIs com Spring Boot a interfaces em Angular e apps Android nativos com Kotlin.',
  email: 'lgfvarella@gmail.com',
  resume: 'assets/Profile.pdf',
  avatar: `https://github.com/${GITHUB_USER}.png`,
};

export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', url: `https://github.com/${GITHUB_USER}`, icon: 'bi-github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/lgvarelladevs/', icon: 'bi-linkedin' },
  { label: 'WhatsApp', url: 'https://wa.me/5562998534001', icon: 'bi-whatsapp' },
  { label: 'E-mail', url: `mailto:${PROFILE.email}`, icon: 'bi-envelope' },
];

export const SECTIONS = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
];

export const SKILLS: SkillGroup[] = [
  { title: 'Front-end', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'] },
  { title: 'Back-end', items: ['Java', 'Spring Boot', 'MySQL'] },
  { title: 'Mobile', items: ['Kotlin', 'Android'] },
  { title: 'Ferramentas', items: ['Git', 'GitHub', 'Linux', 'VS Code'] },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    repo: 'Memoteca',
    title: 'Memoteca',
    description:
      'Web app para guardar trechos de músicas, citações de livros, pensamentos e ideias, com cadastro, edição e listagem de registros.',
    tags: ['Angular', 'TypeScript'],
    image: 'assets/Memoteca.png',
  },
  {
    repo: 'AluraBooks',
    title: 'AluraBooks',
    description:
      'Interface responsiva de uma loja virtual de livros, desenvolvida com HTML, CSS e JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: 'assets/AluraBooks.png',
    demo: 'https://lgfvarella.github.io/AluraBooks/',
  },
  {
    repo: 'AluraPlus',
    title: 'AluraPlus',
    description: 'Landing page de divulgação para uma plataforma de streaming.',
    tags: ['HTML', 'CSS'],
    image: 'assets/AluraPlus.png',
    demo: 'https://lgfvarella.github.io/AluraPlus/',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2022',
    title: 'Análise e Desenvolvimento de Sistemas',
    subtitle: 'Graduação · concluída em dez/2022',
  },
  {
    period: '2019',
    title: 'Administração',
    subtitle: 'Graduação · concluída em dez/2019',
  },
  {
    period: 'Contínuo',
    title: 'Alura',
    subtitle: 'Formações e certificados em desenvolvimento web',
    link: { label: 'Ver certificados', url: `https://cursos.alura.com.br/vitrinedev/${GITHUB_USER}` },
  },
];
