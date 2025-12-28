import { NextRequest, NextResponse } from 'next/server';

interface KakaoPlace {
    id: string;
    place_name: string;
    address_name: string;
    road_address_name: string;
    x: string;
    y: string;
    category_name: string;
    phone: string;
    place_url: string;
}

interface KakaoSearchResponse {
    documents: KakaoPlace[];
    meta: {
        total_count: number;
        pageable_count: number;
        is_end: boolean;
    };
}

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query') || '';

    if (!query) {
        return NextResponse.json({ results: [] });
    }

    const REST_API_KEY = process.env.KAKAO_REST_API_KEY;

    if (!REST_API_KEY) {
        console.error('KAKAO_REST_API_KEY is not set');
        // Fallback to mock data if API key is not set
        return NextResponse.json({
            results: [
                { id: '1', name: '검색 결과 없음', address: 'API 키가 설정되지 않았습니다', lat: 37.5665, lng: 126.978, category: '' }
            ]
        });
    }

    try {
        const response = await fetch(
            `https://dapi.kakao.com/v2/local/search/keyword.json?query=${encodeURIComponent(query)}&size=15`,
            {
                headers: {
                    Authorization: `KakaoAK ${REST_API_KEY}`,
                },
                cache: 'no-store',
            }
        );

        if (!response.ok) {
            console.error('Kakao API error:', response.status, response.statusText);
            return NextResponse.json({ results: [], error: 'Search failed' });
        }

        const data: KakaoSearchResponse = await response.json();

        const results = data.documents.map((place) => ({
            id: place.id,
            name: place.place_name,
            address: place.road_address_name || place.address_name,
            lat: parseFloat(place.y),
            lng: parseFloat(place.x),
            category: place.category_name,
            phone: place.phone,
            placeUrl: place.place_url,
        }));

        return NextResponse.json({ results });
    } catch (error) {
        console.error('Search error:', error);
        return NextResponse.json({ results: [], error: 'Search failed' });
    }
}

