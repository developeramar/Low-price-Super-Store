export interface Category {
  id: string;
  name: string;
  tagline: string;
  itemCount: string;
  iconName: string;
  accentColor: string;
  popularItems: string[];
  aisle: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  brand: string;
  packSizes: string;
  availability: 'In Stock' | 'Fast Moving';
  aisle: string;
  description: string;
  imageEmoji: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
  tag: string;
}

export interface StoreInfo {
  name: string;
  legalGst: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  address: {
    line1: string;
    line2: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  googleMapsUrl: string;
  rating: number;
  totalReviews: number;
  hours: string;
  days: string;
}
