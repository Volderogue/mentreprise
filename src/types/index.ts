export type Page = 'home' | 'about' | 'services' | 'service-detail' | 'contact';

export type RouteParams = {
  page: Page;
  serviceSlug?: string;
};
