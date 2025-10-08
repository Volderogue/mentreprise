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
    history: {
      title: string;
      paragraphs: string[];
    };
    values: {
      title: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    };
    whyChooseUs: {
      title: string;
      items: Array<{
        number: number;
        title: string;
        description: string;
      }>;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    info: {
      phone: {
        title: string;
        description: string;
        number: string;
        availability: string;
      };
      email: {
        title: string;
        description: string;
        address: string;
        response: string;
      };
      location: {
        title: string;
        description: string;
        area: string;
        note: string;
      };
    };
    hours: {
      title: string;
      weekdays: string;
      weekdaysHours: string;
      weekends: string;
      weekendsHours: string;
      emergency: string;
    };
    process: {
      title: string;
      subtitle: string;
      steps: Array<{
        number: number;
        title: string;
        description: string;
      }>;
    };
  };
  home: {
    features: {
      title: string;
      subtitle: string;
      items: string[];
    };
    services: {
      title: string;
      subtitle: string;
      cta: string;
      learnMore: string;
    };
    testimonials: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      subtitle: string;
      primaryButton: string;
      secondaryButton: string;
    };
    advantages: Array<{
      title: string;
      description: string;
    }>;
  };
  aboutPage: {
    cta: {
      title: string;
      subtitle: string;
      button: string;
    };
  };
};

export async function loadContent(): Promise<SiteContent> {
  const response = await fetch('/content.json', { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Impossible de charger le contenu: ${response.status}`);
  }
  return (await response.json()) as SiteContent;
}


