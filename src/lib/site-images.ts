// Images are stored in public/images so Vite serves them in development
// and includes them unchanged in production builds.
export function siteImage(name: string): string {
  return `/images/${name}`;
}
