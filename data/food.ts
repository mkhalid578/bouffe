export interface Restaurant {
  name: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  phone: string;
  cuisine: string;
  price: string;
  rating: number | null;  // can be null if no reviews yet
  review_count: number;
  halal_status: string;
  url: string;
  scraped_at: string;
}

export interface Food {
  location: string;
  total_found: number;
  restaurants: Restaurant[];
  scraped_at: string;
}