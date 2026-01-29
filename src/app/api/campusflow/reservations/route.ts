import { NextResponse } from 'next/server';
import type { Reservation, ApiResponse } from '@/types';

// Mock reservations data
const mockReservations: Reservation[] = [
    {
        id: 1,
        resourceId: 1,
        userId: 1,
        startTime: new Date('2026-01-29T14:00:00'),
        endTime: new Date('2026-01-29T16:00:00'),
        status: 'active',
        estimatedArrival: 8,
    },
    {
        id: 2,
        resourceId: 2,
        userId: 2,
        startTime: new Date('2026-01-29T15:00:00'),
        endTime: new Date('2026-01-29T17:00:00'),
        status: 'pending',
        estimatedArrival: 15,
    },
];

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        const resourceId = searchParams.get('resourceId');

        let filteredReservations = [...mockReservations];

        if (userId) {
            filteredReservations = filteredReservations.filter(
                (r) => r.userId === parseInt(userId)
            );
        }

        if (resourceId) {
            filteredReservations = filteredReservations.filter(
                (r) => r.resourceId === parseInt(resourceId)
            );
        }

        const response: ApiResponse<Reservation[]> = {
            success: true,
            data: filteredReservations,
        };

        return NextResponse.json(response);
    } catch (error) {
        const errorResponse: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch reservations',
        };
        return NextResponse.json(errorResponse, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const newReservation: Reservation = {
            id: mockReservations.length + 1,
            resourceId: body.resourceId,
            userId: body.userId || 1, // Default user for now
            startTime: new Date(body.startTime),
            endTime: new Date(body.endTime),
            status: 'pending',
            estimatedArrival: body.estimatedArrival,
        };

        mockReservations.push(newReservation);

        const response: ApiResponse<Reservation> = {
            success: true,
            data: newReservation,
            message: 'Reservation created successfully',
        };

        return NextResponse.json(response, { status: 201 });
    } catch (error) {
        const errorResponse: ApiResponse<null> = {
            success: false,
            error: 'Failed to create reservation',
        };
        return NextResponse.json(errorResponse, { status: 500 });
    }
}
