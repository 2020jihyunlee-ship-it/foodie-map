import { NextRequest, NextResponse } from 'next/server';
import { Review } from '@/types';

// In-memory storage (use Supabase in production)
let reviews: (Review & { passwordHash: string })[] = [
    {
        id: '1',
        restaurantId: '1',
        author: 'user@example.com',
        rating: 5,
        content: '고기가 정말 맛있어요! 직원분들도 친절하고 분위기도 좋습니다.',
        createdAt: '2025-12-20T10:00:00Z',
        passwordHash: '1234',
    },
    {
        id: '2',
        restaurantId: '1',
        author: 'foodie@test.com',
        rating: 4,
        content: '가격 대비 좋아요. 사이드 메뉴도 맛있었습니다.',
        createdAt: '2025-12-22T14:30:00Z',
        passwordHash: '1234',
    },
];

// GET - Fetch reviews for a restaurant
export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const restaurantId = searchParams.get('restaurantId');

    if (!restaurantId) {
        return NextResponse.json({ error: 'restaurantId is required' }, { status: 400 });
    }

    const restaurantReviews = reviews
        .filter((r) => r.restaurantId === restaurantId)
        .map(({ passwordHash, ...review }) => review);

    return NextResponse.json({ reviews: restaurantReviews });
}

// POST - Create a new review
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { restaurantId, author, rating, content, password } = body;

        // Validation
        if (!restaurantId || !author || !rating || !content || !password) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (rating < 1 || rating > 5) {
            return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
        }

        if (content.length < 10) {
            return NextResponse.json({ error: 'Review must be at least 10 characters' }, { status: 400 });
        }

        const newReview = {
            id: Date.now().toString(),
            restaurantId,
            author,
            rating,
            content,
            createdAt: new Date().toISOString(),
            passwordHash: password, // In production, hash this
        };

        reviews.push(newReview);

        const { passwordHash, ...reviewWithoutPassword } = newReview;
        return NextResponse.json({ review: reviewWithoutPassword }, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }
}
