export const SITE = {
  name: 'Todd Drinkwater',
  title: 'Todd Drinkwater — Notes',
  tagline:
    'Product-minded software engineer in Wellington — working across UX, architecture, cloud cost, and the business problems behind the code.',
  url: 'https://todddrinkwater.github.io',
  github: 'https://github.com/todddrinkwater',
  linkedin: 'https://www.linkedin.com/in/todd-drinkwater/',
  email: '',
  /** Weight profile: 'braun' (600) | 'quiet' (500) | 'gallery' (300) */
  weightProfile: 'braun' as 'braun' | 'quiet' | 'gallery',
  /** Light surface palette: 'paper' | 'braun' | 'gallery' */
  lightPalette: 'paper' as 'paper' | 'braun' | 'gallery',
  /** Curated top-level categories shown in the filter bar (in order) */
  categories: ['Architecture', 'Coding', 'Design', 'Marketing', 'Product'] as const,
};
