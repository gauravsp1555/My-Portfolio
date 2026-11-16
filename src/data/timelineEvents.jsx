import { PROJECTS } from '@/data/projects.data';

export const PORTFOLIO_PROJECT_EVENTS = PROJECTS.map((proj) => ({
  id: proj.id,
  date: proj.date,
  title: proj.title,
  category: proj.category,
  categoryLabel: proj.categoryLabel,
  description: proj.description,
  highlights: proj.highlights,
  tags: proj.tags,
  image: proj.image,
  githubUrl: proj.githubUrl,
  liveUrl: proj.liveUrl,
  likes: proj.likes,
}));
