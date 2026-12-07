import { createClient } from '@supabase/supabase-js';

export const WEBSITE_SLUG = import.meta.env.VITE_WEBSITE_SLUG || 'genesis-autos-1218d5';
const EXPECTED_HUB_SUPABASE_REF = import.meta.env.VITE_HUB_SUPABASE_REF || 'xfguwqqhfktnbfsipyor';

export type ManagedProduct = {
  id: string;
  external_key: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number | string | null;
  currency: string;
  image_path: string | null;
  image_url: string | null;
  brand: string | null;
  details: string | null;
  display_order: number;
  is_published: boolean;
};

export type ManagedService = {
  id: string;
  name: string;
  description: string;
  display_order: number;
  is_published: boolean;
};

export type ManagedBusinessDetails = {
  telephone?: string | null;
  secondary_telephone?: string | null;
  whatsapp?: string | null;
  address?: string | null;
  instagram?: string | null;
  tiktok?: string | null;
  telegram?: string | null;
};

export type ManagedWebsiteContentRecord = {
  title?: string | null;
  description?: string | null;
  logo_url?: string | null;
  business_details?: ManagedBusinessDetails | null;
  content?: Record<string, unknown> | null;
};

export type ManagedWebsiteContent = {
  website: { id: string; name: string; slug: string; status: string };
  content: ManagedWebsiteContentRecord | null;
  products: ManagedProduct[];
  services: ManagedService[];
};

function getSupabaseClient() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase configuration. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment.',
    );
  }

  const configuredRef = new URL(supabaseUrl).hostname.split('.')[0];
  if (configuredRef !== EXPECTED_HUB_SUPABASE_REF) {
    throw new Error(
      `Supabase project mismatch: configured ref "${configuredRef}", expected MetroDEVOPS Hub Supabase ref "${EXPECTED_HUB_SUPABASE_REF}". Update the storefront environment before enabling managed content.`,
    );
  }

  return createClient(supabaseUrl, supabaseAnonKey);
}

/**
 * Products supplied from the 6 December 2026 Genesis Autos price list.
 * Images are intentionally left empty until the matching files are uploaded
 * into the repository's public folder.
 */
const DECEMBER_CATALOGUE_PRODUCTS: ManagedProduct[] = [
  {
    id: 'local-hardex-engine-oil-5w20-5w30-0w20',
    external_key: 'local-hardex-engine-oil-5w20-5w30-0w20',
    name: 'Hardex Engine Oil',
    slug: 'hardex-engine-oil-5w20-5w30-0w20',
    category: 'Engine Oil',
    description: 'Hardex engine oil available in 5W-20, 5W-30 and 0W-20 grades from Genesis Autos.',
    price: 45000,
    currency: 'NGN',
    image_path: null,
    image_url: null,
    brand: 'Hardex',
    details: 'Available grades: 5W-20, 5W-30, 0W-20',
    display_order: 9001,
    is_published: true,
  },
  {
    id: 'local-air-freshener-big',
    external_key: 'local-air-freshener-big',
    name: 'Liquid Air Freshener — Large',
    slug: 'air-freshener-big',
    category: 'Car Accessories',
    description: 'Large-size liquid car air freshener.',
    price: 12000,
    currency: 'NGN',
    image_path: null,
    image_url: 'https://tinyurl.com/3yst2lct',
    brand: null,
    details: 'Liquid air freshener · Large size',
    display_order: 9002,
    is_published: true,
  },
  {
    id: 'local-air-freshener-small',
    external_key: 'local-air-freshener-small',
    name: 'Liquid Air Freshener — Small',
    slug: 'air-freshener-small',
    category: 'Car Accessories',
    description: 'Small-size liquid car air freshener.',
    price: 7000,
    currency: 'NGN',
    image_path: null,
    image_url: 'https://tinyurl.com/3yf5cdwc',
    brand: null,
    details: 'Liquid air freshener · Small size',
    display_order: 9003,
    is_published: true,
  },
  {
    id: 'local-plate-number-guide',
    external_key: 'local-plate-number-guide',
    name: 'Plate Number Guide',
    slug: 'plate-number-guide',
    category: 'Car Accessories',
    description: 'Number plate frame and guide for vehicles.',
    price: 10000,
    currency: 'NGN',
    image_path: null,
    image_url: 'https://tinyurl.com/2sl3h985',
    brand: null,
    details: 'Number plate frame / guide',
    display_order: 9004,
    is_published: true,
  },
  {
    id: 'local-centre-arm-rest-cup-holder',
    external_key: 'local-centre-arm-rest-cup-holder',
    name: 'Centre Arm Rest with Cup Holder',
    slug: 'centre-arm-rest-cup-holder',
    category: 'Car Accessories',
    description: 'Centre arm rest with an integrated cup holder.',
    price: 20000,
    currency: 'NGN',
    image_path: null,
    image_url: 'https://tinyurl.com/3xknvw5b',
    brand: null,
    details: 'Centre arm rest with cup holder',
    display_order: 9005,
    is_published: true,
  },
  {
    id: 'local-car-tissue-box',
    external_key: 'local-car-tissue-box',
    name: 'Car Tissue Box',
    slug: 'car-tissue-box',
    category: 'Car Accessories',
    description: 'Tissue box for use in your car.',
    price: 15000,
    currency: 'NGN',
    image_path: null,
    image_url: null,
    brand: null,
    details: 'Car tissue box',
    display_order: 9006,
    is_published: true,
  },
];

/**
 * Public storefront loader. It deliberately sees only the live website and
 * published products/services; draft content remains private to the manager.
 */
export async function loadWebsiteContent(): Promise<ManagedWebsiteContent> {
  const supabase = getSupabaseClient();

  const { data: website, error: websiteError } = await supabase
    .from('websites')
    .select('id, name, slug, status')
    .eq('slug', WEBSITE_SLUG)
    .eq('status', 'live')
    .single();

  if (websiteError) throw websiteError;

  const [contentResult, productsResult, servicesResult] = await Promise.all([
    supabase
      .from('website_content')
      .select('title, description, logo_url, business_details, content')
      .eq('website_id', website.id)
      .maybeSingle(),
    supabase
      .from('products')
      .select('id, external_key, name, slug, category, description, price, currency, image_path, image_url, brand, details, display_order, is_published')
      .eq('website_id', website.id)
      .eq('is_published', true)
      .order('display_order'),
    supabase
      .from('services')
      .select('id, name, description, display_order, is_published')
      .eq('website_id', website.id)
      .eq('is_published', true)
      .order('display_order'),
  ]);

  if (contentResult.error) throw contentResult.error;
  if (productsResult.error) throw productsResult.error;

  const publishedProducts = (productsResult.data ?? []) as ManagedProduct[];
  const existingSlugs = new Set(publishedProducts.map((product) => product.slug));
  const additionalProducts = DECEMBER_CATALOGUE_PRODUCTS.filter((product) => !existingSlugs.has(product.slug));

  return {
    website,
    content: (contentResult.data as ManagedWebsiteContentRecord | null) ?? null,
    products: [...publishedProducts, ...additionalProducts],
    services: (servicesResult.data ?? []) as ManagedService[],
  };
}
