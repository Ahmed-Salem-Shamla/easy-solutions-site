/**
 * The system map. Text: structure.<id>.title, structure.<id>.text, structure.<id>.<item>
 *
 * screenshots: screenshot group whose names link to their picture
 * items:       names without a picture
 */
export const SYSTEM_NODES = {
  site: { technology: 'Next.js, Tailwind CSS', hasText: true, screenshots: 'site', items: [] },
  dashboard: {
    technology: 'Next.js, Material UI',
    hasText: true,
    screenshots: 'dashboard',
    items: ['reviews', 'admins', 'cvs', 'legal'],
  },
  api: {
    technology: 'ASP.NET Core',
    hasText: true,
    items: ['auth', 'passwords', 'permissions', 'limits', 'realtime', 'docs'],
  },
  database: {
    technology: 'SQL Server',
    hasText: false,
    items: ['tables', 'visibility', 'views', 'backup'],
  },
};
