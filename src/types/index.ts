export interface Restaurant {
    id: string;
    name: string;
    address: string;
    lat: number;
    lng: number;
    category: string;
    phone?: string;
    avgRating: number;
    reviewCount: number;
}

export interface Review {
    id: string;
    restaurantId: string;
    author: string;
    rating: number;
    content: string;
    createdAt: string;
}

export interface SearchResult {
    name: string;
    address: string;
    lat: number;
    lng: number;
    category?: string;
}
