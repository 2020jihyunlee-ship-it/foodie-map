import { NextRequest, NextResponse } from 'next/server';

// Mock search results (in production, use Naver/Kakao Place API)
const mockPlaces = [
    { name: '이차돌 신설동점', address: '서울특별시 종로구 종로 405 1층', lat: 37.5765, lng: 127.0245, category: '한식>소고기구이' },
    { name: '이차돌 플러스 돌곶이역점', address: '서울특별시 성북구 돌곶이로 62 1층', lat: 37.6015, lng: 127.0395, category: '한식>소고기구이' },
    { name: '이차돌 도래울점', address: '서울특별시 서초구 신반포로 270', lat: 37.4965, lng: 127.0145, category: '한식>소고기구이' },
    { name: '스타벅스 시청역점', address: '서울특별시 중구 세종대로 110', lat: 37.5662, lng: 126.9775, category: '카페' },
    { name: '맛있는 국밥집', address: '서울특별시 중구 을지로 123', lat: 37.5665, lng: 126.985, category: '한식>국밥' },
];

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query')?.toLowerCase() || '';

    if (!query) {
        return NextResponse.json({ results: [] });
    }

    // Filter mock data (in production, call external API)
    const results = mockPlaces.filter(
        (place) =>
            place.name.toLowerCase().includes(query) ||
            place.address.toLowerCase().includes(query)
    );

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    return NextResponse.json({ results });
}
