'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import SearchBar from '@/components/SearchBar';
import SearchResultModal from '@/components/SearchResultModal';
import RestaurantPopup from '@/components/RestaurantPopup';
import { Restaurant, SearchResult } from '@/types';

// Dynamic import for KakaoMap (no SSR)
const KakaoMap = dynamic(() => import('@/components/KakaoMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
    </div>
  ),
});

// Mock data for demo
const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: '이차돌 신설동점',
    address: '서울특별시 종로구 종로 405 1층',
    lat: 37.5765,
    lng: 127.0245,
    category: '한식>소고기구이',
    avgRating: 4.5,
    reviewCount: 128,
  },
  {
    id: '2',
    name: '맛있는 국밥집',
    address: '서울특별시 중구 을지로 123',
    lat: 37.5665,
    lng: 126.985,
    category: '한식>국밥',
    avgRating: 4.2,
    reviewCount: 85,
  },
  {
    id: '3',
    name: '스타벅스 시청역점',
    address: '서울특별시 중구 세종대로 110',
    lat: 37.5662,
    lng: 126.9775,
    category: '카페',
    avgRating: 4.0,
    reviewCount: 234,
  },
];

export default function Home() {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number } | undefined>();

  const handleSearch = useCallback((results: SearchResult[]) => {
    setSearchResults(results);
    setIsModalOpen(results.length > 0);

    // Center map on first result
    if (results.length > 0) {
      setMapCenter({ lat: results[0].lat, lng: results[0].lng });
    }
  }, []);

  const handleMarkerClick = useCallback((restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const handleClosePopup = useCallback(() => {
    setSelectedRestaurant(null);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Search Bar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 w-full px-4 max-w-2xl">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Map */}
      <div className="absolute inset-0">
        <KakaoMap
          restaurants={mockRestaurants}
          onMarkerClick={handleMarkerClick}
          center={mapCenter}
        />
      </div>

      {/* Search Results Modal */}
      <SearchResultModal
        results={searchResults}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* Restaurant Popup */}
      <RestaurantPopup
        restaurant={selectedRestaurant}
        isOpen={!!selectedRestaurant}
        onClose={handleClosePopup}
      />
    </div>
  );
}
