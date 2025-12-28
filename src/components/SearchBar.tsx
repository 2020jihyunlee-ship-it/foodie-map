'use client';

import { useState, useCallback } from 'react';
import { SearchResult } from '@/types';

interface SearchBarProps {
    onSearch: (results: SearchResult[]) => void;
    onLoading?: (loading: boolean) => void;
}

export default function SearchBar({ onSearch, onLoading }: SearchBarProps) {
    const [query, setQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    const handleSearch = useCallback(async () => {
        if (!query.trim()) return;

        setIsSearching(true);
        onLoading?.(true);

        try {
            const response = await fetch(`/api/search?query=${encodeURIComponent(query)}`);
            const data = await response.json();
            onSearch(data.results || []);
        } catch (error) {
            console.error('Search failed:', error);
            onSearch([]);
        } finally {
            setIsSearching(false);
            onLoading?.(false);
        }
    }, [query, onSearch, onLoading]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="relative w-full max-w-2xl">
            <div className="flex items-center bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="장소명을 검색하세요"
                    className="flex-1 px-6 py-4 text-gray-800 placeholder-gray-400 focus:outline-none text-base"
                />
                <button
                    onClick={handleSearch}
                    disabled={isSearching}
                    className="px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50"
                >
                    {isSearching ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    )}
                </button>
            </div>
        </div>
    );
}
