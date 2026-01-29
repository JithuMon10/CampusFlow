import { NextResponse } from 'next/server';
import type { Resource, ApiResponse } from '@/types';

// Mock database - will be replaced with real database
const mockResources: Resource[] = [
    {
        id: 1,
        name: 'Main Library - Floor 3',
        category: 'Study Spaces',
        status: 'available',
        available: 35,
        total: 50,
        location: 'Main Building',
        description: 'Quiet study area with individual desks',
        lastUpdated: new Date(),
    },
    {
        id: 2,
        name: 'Computer Lab A',
        category: 'Equipment',
        status: 'partial',
        available: 8,
        total: 30,
        location: 'Computer Science Block',
        description: 'High-performance workstations',
        lastUpdated: new Date(),
    },
    {
        id: 3,
        name: 'Auditorium',
        category: 'Facilities',
        status: 'occupied',
        available: 0,
        total: 200,
        location: 'Main Building',
        description: 'Main campus auditorium with AV equipment',
        lastUpdated: new Date(),
    },
    {
        id: 4,
        name: 'Maker Space',
        category: 'Facilities',
        status: 'available',
        available: 12,
        total: 15,
        location: 'Engineering Block',
        description: '3D printers, laser cutters, and workshop tools',
        lastUpdated: new Date(),
    },
    {
        id: 5,
        name: 'Group Study Room 1',
        category: 'Study Spaces',
        status: 'available',
        available: 1,
        total: 1,
        location: 'Library Building',
        description: 'Room for 6-8 people with whiteboard',
        lastUpdated: new Date(),
    },
    {
        id: 6,
        name: 'Physics Lab Equipment',
        category: 'Equipment',
        status: 'partial',
        available: 15,
        total: 25,
        location: 'Physics Block',
        description: 'Lab equipment for experiments',
        lastUpdated: new Date(),
    },
];

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const status = searchParams.get('status');

        let filteredResources = [...mockResources];

        // Filter by category
        if (category && category !== 'all') {
            filteredResources = filteredResources.filter(
                (resource) => resource.category === category
            );
        }

        // Filter by status
        if (status) {
            filteredResources = filteredResources.filter(
                (resource) => resource.status === status
            );
        }

        const response: ApiResponse<Resource[]> = {
            success: true,
            data: filteredResources,
            message: `Found ${filteredResources.length} resources`,
        };

        return NextResponse.json(response);
    } catch (error) {
        const errorResponse: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch resources',
        };
        return NextResponse.json(errorResponse, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const newResource: Resource = {
            id: mockResources.length + 1,
            name: body.name,
            category: body.category,
            status: body.status || 'available',
            available: body.available,
            total: body.total,
            location: body.location,
            description: body.description,
            lastUpdated: new Date(),
        };

        mockResources.push(newResource);

        const response: ApiResponse<Resource> = {
            success: true,
            data: newResource,
            message: 'Resource created successfully',
        };

        return NextResponse.json(response, { status: 201 });
    } catch (error) {
        const errorResponse: ApiResponse<null> = {
            success: false,
            error: 'Failed to create resource',
        };
        return NextResponse.json(errorResponse, { status: 500 });
    }
}
