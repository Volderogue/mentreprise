export type JsonService = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string;
  short_description: string;
  starting_price: number;
  price_unit: string;
  image_url: string | null;
  category: string;
  is_featured: boolean;
  order_index: number;
  // Nouveau: données imbriquées optionnelles par service
  features?: NestedServiceFeature[];
  process_steps?: NestedServiceProcessStep[];
  testimonials?: NestedTestimonial[];
};

export type JsonServiceFeature = {
  id: string;
  service_id: string;
  title: string;
  description: string | null;
  icon: string | null;
  order_index: number;
};

// Types imbriqués (sans service_id)
export type NestedServiceFeature = {
  id?: string;
  title: string;
  description: string | null;
  icon: string | null;
  order_index: number;
};

export type JsonServiceProcessStep = {
  id: string;
  service_id: string;
  step_number: number;
  title: string;
  description: string;
};

export type NestedServiceProcessStep = {
  id?: string;
  step_number: number;
  title: string;
  description: string;
};

export type JsonTestimonial = {
  id: string;
  service_id: string | null;
  client_name: string;
  client_company: string | null;
  rating: number;
  comment: string;
  location: string | null;
  date: string;
  is_featured: boolean;
};

export type NestedTestimonial = {
  id?: string;
  client_name: string;
  client_company: string | null;
  rating: number;
  comment: string;
  location: string | null;
  date: string;
  is_featured: boolean;
};

export type ServicesData = {
  services: JsonService[];
  // Ancienne structure conservée pour rétrocompatibilité
  features?: JsonServiceFeature[];
  process_steps?: JsonServiceProcessStep[];
  testimonials?: JsonTestimonial[];
};

const SERVICES_URL = '/maxytravaux/services.json';

export async function loadServicesData(): Promise<ServicesData> {
  const response = await fetch(SERVICES_URL, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Impossible de charger les services: ${response.status}`);
  }
  return (await response.json()) as ServicesData;
}

export async function loadAllServices() {
  const data = await loadServicesData();
  return data.services;
}

export async function loadFeaturedServices() {
  const all = await loadAllServices();
  return all.filter((s) => s.is_featured).sort((a, b) => a.order_index - b.order_index);
}

export async function loadServiceBySlug(slug: string) {
  const all = await loadAllServices();
  return all.find((s) => s.slug === slug) || null;
}

export async function loadServiceFeatures(serviceId: string) {
  const data = await loadServicesData();
  const service = data.services.find((s) => s.id === serviceId);
  if (service && service.features && service.features.length > 0) {
    return service.features
      .map((f, idx) => ({
        id: f.id || `f-${serviceId}-${idx + 1}`,
        service_id: serviceId,
        title: f.title,
        description: f.description ?? null,
        icon: f.icon ?? null,
        order_index: f.order_index,
      }))
      .sort((a, b) => a.order_index - b.order_index);
  }
  const features = data.features ?? [];
  return features.filter((f) => f.service_id === serviceId).sort((a, b) => a.order_index - b.order_index);
}

export async function loadServiceProcessSteps(serviceId: string) {
  const data = await loadServicesData();
  const service = data.services.find((s) => s.id === serviceId);
  if (service && service.process_steps && service.process_steps.length > 0) {
    return service.process_steps
      .map((p, idx) => ({
        id: p.id || `p-${serviceId}-${idx + 1}`,
        service_id: serviceId,
        step_number: p.step_number,
        title: p.title,
        description: p.description,
      }))
      .sort((a, b) => a.step_number - b.step_number);
  }
  const steps = data.process_steps ?? [];
  return steps.filter((p) => p.service_id === serviceId).sort((a, b) => a.step_number - b.step_number);
}

export async function loadServiceTestimonials(serviceId: string) {
  const data = await loadServicesData();
  const service = data.services.find((s) => s.id === serviceId);
  if (service && service.testimonials && service.testimonials.length > 0) {
    return service.testimonials
      .map((t, idx) => ({
        id: t.id || `t-${serviceId}-${idx + 1}`,
        service_id: serviceId,
        client_name: t.client_name,
        client_company: t.client_company ?? null,
        rating: t.rating,
        comment: t.comment,
        location: t.location ?? null,
        date: t.date,
        is_featured: t.is_featured,
      }))
      .slice(0, 3);
  }
  const testimonials = data.testimonials ?? [];
  return testimonials.filter((t) => t.service_id === serviceId).slice(0, 3);
}

export async function loadRelatedServices(category: string, excludeId: string, limit = 3) {
  const all = await loadAllServices();
  return all.filter((s) => s.category === category && s.id !== excludeId).slice(0, limit);
}


