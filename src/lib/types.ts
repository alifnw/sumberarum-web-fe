export type Media = {
  id?: number;
  url?: string | null;
  alt_text?: string | null;
  caption?: string | null;
  name?: string | null;
  mime_type?: string | null;
  size?: number | null;
};

export type PaginationMeta = {
  current_page: number;
  last_page: number;
  per_page?: number;
  total?: number;
};

export type ApiCollection<T> = {
  data: T[];
  meta?: PaginationMeta;
};

export type ApiResult<T> = {
  data: T;
  source: "api" | "fallback";
  error?: string;
  failure?: "not_found" | "unavailable";
  status?: number;
};

export type Service = {
  id?: number;
  name: string;
  slug: string;
  summary?: string | null;
  description?: string | null;
  icon?: string | null;
  duration?: string | null;
  cost_amount?: string | number | null;
  cost_label?: string | null;
  office_hours?: string | null;
  notes?: string | null;
  is_featured?: boolean;
  hero_media?: Media | null;
  steps?: Array<{
    id?: number;
    title: string;
    description?: string | null;
    timing?: string | null;
  }>;
  requirements?: Array<{
    id?: number;
    title: string;
    description?: string | null;
    type?: string;
  }>;
  documents?: Array<{
    id?: number;
    title: string;
    description?: string | null;
    media?: Media | null;
  }>;
  contacts?: Array<{
    id?: number;
    unit_name: string;
    contact_person?: string | null;
    phone?: string | null;
    whatsapp?: string | null;
    email?: string | null;
    address?: string | null;
  }>;
};

export type NewsArticle = {
  id?: number;
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string | null;
  category?: { name: string; slug?: string } | null;
  tags?: Array<{ name: string; slug?: string }>;
  author?: { name: string } | null;
  featured_media?: Media | null;
  is_featured?: boolean;
  view_count?: number;
  published_at?: string | null;
};

export type Official = {
  id?: number;
  parent_id?: number | null;
  name: string;
  position: string;
  unit?: string | null;
  level?: number;
  sort_order?: number;
  media?: Media | null;
  children?: Official[];
};

export type Institution = {
  id?: number;
  name: string;
  slug: string;
  acronym?: string | null;
  summary?: string | null;
  description?: string | null;
  vision?: string | null;
  mission?: string[] | null;
  media?: Media | null;
  members?: Array<{
    id?: number;
    parent_id?: number | null;
    name: string;
    position: string;
    division?: string | null;
    term?: string | null;
    sort_order?: number;
    media?: Media | null;
  }>;
  programs?: Array<{
    id?: number;
    title: string;
    summary?: string | null;
  }>;
  documents?: Array<{
    id?: number;
    title: string;
    description?: string | null;
    document_type?: string | null;
    media?: Media | null;
  }>;
};

export type Umkm = {
  id?: number;
  name: string;
  slug: string;
  owner_name?: string | null;
  summary?: string | null;
  description?: string | null;
  address?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  instagram_url?: string | null;
  marketplace_url?: string | null;
  map_url?: string | null;
  opening_hours?: string | null;
  products?: string[] | null;
  category?: { name: string; slug?: string } | null;
  featured_media?: Media | null;
  media?: Media[];
};

export type Project = {
  id?: number;
  title: string;
  slug: string;
  location?: string | null;
  description?: string | null;
  budget_amount?: string | number | null;
  project_status?: string | null;
  progress?: number | null;
  starts_at?: string | null;
  ends_at?: string | null;
  featured_media?: Media | null;
  fiscal_year?: { year: number; label?: string };
};

export type PublicDocument = {
  id?: number;
  title: string;
  slug?: string;
  download_url?: string | null;
  document_type?: string | null;
  reference_number?: string | null;
  description?: string | null;
  document_date?: string | null;
  media?: Media | null;
  fiscal_year?: number | null;
};

export type BudgetCategory = {
  id?: number;
  name: string;
  type: "revenue" | "expenditure" | "financing";
  budget_amount?: number;
};

export type ProfileSection = {
  key: string;
  title: string;
  slug?: string;
  summary?: string | null;
  content?: string | null;
  data?: unknown;
  media?: Media | null;
};

export type SiteSettings = Record<string, unknown>;

export type SitePayload = {
  settings?: SiteSettings;
  profile?: ProfileSection | null;
  officials?: Official[];
};

export type BudgetSummary = {
  fiscal_year: {
    year: number;
    label: string;
    dataset_type?: "plan" | "amendment" | "realization";
  };
  totals: Array<{
    type: "revenue" | "expenditure" | "financing";
    budget_amount: string;
    realized_amount: string | null;
    realization_percentage: string | null;
  }>;
  categories: Array<{
    id?: number;
    type: "revenue" | "expenditure" | "financing";
    code?: string | null;
    name: string;
    budget_amount: string;
    realized_amount?: string | null;
  }>;
  revenue_sources: Array<{
    id?: number;
    name: string;
    description?: string | null;
    budget_amount: string;
    realized_amount?: string | null;
  }>;
};

export type AdminUser = {
  id: number;
  name: string;
  email: string;
  is_active: boolean;
  role?: {
    id?: number;
    name?: "super_admin" | "editor" | string;
    label?: string;
  } | null;
};
