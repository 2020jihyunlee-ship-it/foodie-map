'use client';

import { SearchResult } from '@/types';
import Link from 'next/link';

interface SearchResultModalProps {
    results: SearchResult[];
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchResultModal({ results, isOpen, onClose }: SearchResultModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[70vh] overflow-hidden z-10">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">검색 결과</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Results */}
                <div className="overflow-y-auto max-h-[calc(70vh-80px)]">
                    {results.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            검색 결과가 없습니다
                        </div>
                    ) : (
                        <ul className="divide-y divide-gray-100">
                            {results.map((result, index) => (
                                <li key={index} className="p-4 hover:bg-gray-50 transition-colors">
                                    <div className="mb-3">
                                        <h3 className="font-semibold text-gray-900 text-lg">{result.name}</h3>
                                        <p className="text-sm text-gray-500 mt-1">{result.address}</p>
                                        {result.category && (
                                            <span className="inline-block mt-2 px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                                                {result.category}
                                            </span>
                                        )}
                                    </div>
                                    <Link
                                        href={`/review/write?name=${encodeURIComponent(result.name)}&address=${encodeURIComponent(result.address)}&lat=${result.lat}&lng=${result.lng}`}
                                        className="block w-full py-3 bg-gray-900 text-white text-center rounded-lg font-medium hover:bg-gray-800 transition-colors"
                                    >
                                        리뷰 작성
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}
