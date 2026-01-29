import { NextResponse } from 'next/server';
import type { ApiResponse, Resource } from '@/types';

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        // Mock data - will be replaced with database query
        const resource: Resource = {
            id: parseInt(params.id),
            name: 'Main Library - Floor 3',
            category: 'Study Spaces',
            status: 'available',
            available: 35,
            total: 50,
            location: 'Main Building',
            description: 'Quiet study area with individual desks and power outlets',
            lastUpdated: new Date(),
        };

        const response: ApiResponse<Resource> = {
            success: true,
            data: resource,
        };

        return NextResponse.json(response);
    } catch (error) {
        const errorResponse: ApiResponse<null> = {
            success: false,
            error: 'Resource not found',
        };
        return NextResponse.json(errorResponse, { status: 404 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();

        // Update resource in database
        const updatedResource: Resource = {
            id: parseInt(params.id),
            ...body,
            lastUpdated: new Date(),
        };

        const response: ApiResponse<Resource> = {
            success: true,
            data: updatedResource,
            message: 'Resource updated successfully',
        };

        return NextResponse.json(response);
    } catch (error) {
        const errorResponse: ApiResponse<null> = {
            success: false,
            error: 'Failed to update resource',
        };
        return NextResponse.json(errorResponse, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        // Delete resource from database
        const response: ApiResponse<null> = {
            success: true,
            message: 'Resource deleted successfully',
        };

        return NextResponse.json(response);
    } catch (error) {
        const errorResponse: ApiResponse<null> = {
            success: false,
            error: 'Failed to delete resource',
        };
        return NextResponse.json(errorResponse, { status: 500 });
    }
}
