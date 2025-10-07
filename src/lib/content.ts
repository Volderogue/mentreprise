export type SiteContent = {
  hero: {
    title: string;
    titleHighlight?: string;
    subtitle: string;
    ctaPrimaryLabel: string;
    ctaSecondaryLabel: string;
    image: string;
  };
  about: {
    title: string;
    tagline: string;
    image: string;
  };
};

export async function loadContent(): Promise<SiteContent> {
  const response = await fetch('/content.json', { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Impossible de charger le contenu: ${response.status}`);
  }
  return (await response.json()) as SiteContent;
}


