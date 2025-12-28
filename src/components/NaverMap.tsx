'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Restaurant } from '@/types';

interface NaverMapProps {
    restaurants: Restaurant[];
    onMarkerClick?: (restaurant: Restaurant) => void;
    center?: { lat: number; lng: number };
}

export default function NaverMap({ restaurants, onMarkerClick, center }: NaverMapProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<naver.maps.Map | null>(null);
    const markersRef = useRef<naver.maps.Marker[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Initialize map
    useEffect(() => {
        const script = document.createElement('script');
        script.src = `https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}`;
        script.async = true;
        script.onload = () => setIsLoaded(true);
        document.head.appendChild(script);

        return () => {
            document.head.removeChild(script);
        };
    }, []);

    // Create map instance
    useEffect(() => {
        if (!isLoaded || !mapRef.current || mapInstanceRef.current) return;

        const defaultCenter = center || { lat: 37.5665, lng: 126.978 }; // Seoul

        mapInstanceRef.current = new window.naver.maps.Map(mapRef.current, {
            center: new window.naver.maps.LatLng(defaultCenter.lat, defaultCenter.lng),
            zoom: 15,
            zoomControl: true,
            zoomControlOptions: {
                position: window.naver.maps.Position.TOP_RIGHT,
            },
        });

        // Get current location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    mapInstanceRef.current?.setCenter(
                        new window.naver.maps.LatLng(latitude, longitude)
                    );
                },
                () => console.log('Geolocation permission denied')
            );
        }
    }, [isLoaded, center]);

    // Update markers
    const updateMarkers = useCallback(() => {
        if (!mapInstanceRef.current || !isLoaded) return;

        // Clear existing markers
        markersRef.current.forEach((marker) => marker.setMap(null));
        markersRef.current = [];

        // Add new markers
        restaurants.forEach((restaurant) => {
            const marker = new window.naver.maps.Marker({
                position: new window.naver.maps.LatLng(restaurant.lat, restaurant.lng),
                map: mapInstanceRef.current!,
                icon: {
                    content: `
            <div class="marker-container" style="
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 8px 12px;
              border-radius: 20px;
              font-size: 12px;
              font-weight: 600;
              box-shadow: 0 4px 12px rgba(0,0,0,0.3);
              white-space: nowrap;
              cursor: pointer;
              transform: translate(-50%, -100%);
            ">
              ⭐ ${restaurant.avgRating.toFixed(1)}
            </div>
          `,
                },
            });

            window.naver.maps.Event.addListener(marker, 'click', () => {
                onMarkerClick?.(restaurant);
            });

            markersRef.current.push(marker);
        });
    }, [restaurants, onMarkerClick, isLoaded]);

    useEffect(() => {
        updateMarkers();
    }, [updateMarkers]);

    // Update center when prop changes
    useEffect(() => {
        if (center && mapInstanceRef.current) {
            mapInstanceRef.current.setCenter(
                new window.naver.maps.LatLng(center.lat, center.lng)
            );
        }
    }, [center]);

    return (
        <div className="relative w-full h-full">
            <div ref={mapRef} className="w-full h-full" />
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
                </div>
            )}
        </div>
    );
}
