'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Restaurant } from '@/types';

interface KakaoMapProps {
    restaurants: Restaurant[];
    onMarkerClick?: (restaurant: Restaurant) => void;
    center?: { lat: number; lng: number };
}

export default function KakaoMap({ restaurants, onMarkerClick, center }: KakaoMapProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<kakao.maps.Map | null>(null);
    const markersRef = useRef<kakao.maps.Marker[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Initialize Kakao Maps
    useEffect(() => {
        const script = document.createElement('script');
        script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_KAKAO_MAP_APP_KEY}&autoload=false`;
        script.async = true;

        script.onload = () => {
            window.kakao.maps.load(() => {
                setIsLoaded(true);
            });
        };

        document.head.appendChild(script);

        return () => {
            if (document.head.contains(script)) {
                document.head.removeChild(script);
            }
        };
    }, []);

    // Create map instance
    useEffect(() => {
        if (!isLoaded || !mapRef.current || mapInstanceRef.current) return;

        const defaultCenter = center || { lat: 37.5665, lng: 126.978 }; // Seoul

        const mapOption = {
            center: new window.kakao.maps.LatLng(defaultCenter.lat, defaultCenter.lng),
            level: 3, // zoom level (1-14, lower = more zoom)
        };

        mapInstanceRef.current = new window.kakao.maps.Map(mapRef.current, mapOption);

        // Add zoom control
        const zoomControl = new window.kakao.maps.ZoomControl();
        mapInstanceRef.current.addControl(
            zoomControl,
            window.kakao.maps.ControlPosition.RIGHT
        );

        // Get current location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const locPosition = new window.kakao.maps.LatLng(latitude, longitude);
                    mapInstanceRef.current?.setCenter(locPosition);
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
            const position = new window.kakao.maps.LatLng(restaurant.lat, restaurant.lng);

            // Create custom marker content
            const content = document.createElement('div');
            content.style.cssText = `
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 8px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        white-space: nowrap;
        cursor: pointer;
        animation: markerPulse 2s ease-in-out infinite;
      `;
            content.innerHTML = `⭐ ${restaurant.avgRating.toFixed(1)}`;

            // Create custom overlay
            const customOverlay = new window.kakao.maps.CustomOverlay({
                position: position,
                content: content,
                yAnchor: 1,
            });

            customOverlay.setMap(mapInstanceRef.current);

            // Add click event
            content.addEventListener('click', () => {
                onMarkerClick?.(restaurant);
            });

            // Store for cleanup (cast to Marker for typing)
            markersRef.current.push(customOverlay as any);
        });
    }, [restaurants, onMarkerClick, isLoaded]);

    useEffect(() => {
        updateMarkers();
    }, [updateMarkers]);

    // Update center when prop changes
    useEffect(() => {
        if (center && mapInstanceRef.current && isLoaded) {
            const moveLatLon = new window.kakao.maps.LatLng(center.lat, center.lng);
            mapInstanceRef.current.setCenter(moveLatLon);
        }
    }, [center, isLoaded]);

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
