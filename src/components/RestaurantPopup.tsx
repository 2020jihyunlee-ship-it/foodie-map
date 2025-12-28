'use client';

import { Restaurant } from '@/types';
import StarRating from './StarRating';
import Link from 'next/link';

interface RestaurantPopupProps {
    restaurant: Restaurant | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function RestaurantPopup({ restaurant, isOpen, onClose }: RestaurantPopupProps) {
    if (!isOpen || !restaurant) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 p-4 md:absolute md:bottom-8 md:left-1/2 md:-translate-x-1/2 md:w-96">
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <h3 className="font-bold text-xl text-gray-900">{restaurant.name}</h3>
                        <p className="text-sm text-gray-500 mt-1">{restaurant.address}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors ml-2"
                    >
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex items-center gap-3 mb-4">
                    <StarRating rating={restaurant.avgRating} readonly size="sm" />
                    <span className="text-lg font-semibold text-gray-900">{restaurant.avgRating.toFixed(1)}</span>
                    <span className="text-sm text-gray-500">({restaurant.reviewCount}개 리뷰)</span>
                </div>

                {restaurant.category && (
                    <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full mb-4">
                        {restaurant.category}
                    </span>
                )}

                <div className="flex gap-3">
                    <Link
                        href={`/restaurant/${restaurant.id}`}
                        className="flex-1 py-3 bg-gray-100 text-gray-900 text-center rounded-xl font-medium hover:bg-gray-200 transition-colors"
                    >
                        리뷰 보기
                    </Link>
                    <Link
                        href={`/review/write?id=${restaurant.id}&name=${encodeURIComponent(restaurant.name)}&address=${encodeURIComponent(restaurant.address)}`}
                        className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-center rounded-xl font-medium hover:from-purple-700 hover:to-indigo-700 transition-all"
                    >
                        리뷰 작성
                    </Link>
                </div>
            </div>
        </div>
    );
}
