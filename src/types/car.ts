export interface Car {
  id: number;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage?: number;
  fuel: string;
  transmission: string;
  engine: string;
  power: number;
  drive: string;
  bodyType: string;
  color: string;
  images: string[];
  features: string[];
  isNew: boolean;
  location: string;
  rating?: number;
  description?: string;
  warranty?: string;
  isElectric?: boolean;
}

export interface CarFilters {
  brand?: string;
  priceMin?: number;
  priceMax?: number;
  yearMin?: number;
  yearMax?: number;
  fuel?: string;
  transmission?: string;
  bodyType?: string;
  drive?: string;
  isNew?: boolean;
}