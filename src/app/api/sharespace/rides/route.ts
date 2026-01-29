import { NextResponse } from 'next/server';

const mockRides = [
    {
        id: 1,
        driver: 'Mathew Thomas',
        from: 'Kaloopara College',
        to: 'Thiruvalla',
        time: '4:30 PM Today',
        seats: 3,
        cost: 40,
        verified: true,
        vehicle: 'Swift Dzire'
    },
    {
        id: 2,
        driver: 'Ananthu V.',
        from: 'Kottayam',
        to: 'College',
        time: '8:30 AM Tomorrow',
        seats: 2,
        cost: 60,
        verified: true,
        vehicle: 'Polo GT'
    },
    {
        id: 3,
        driver: 'Karthik S.',
        from: 'College',
        to: 'Chengannur',
        time: '4:45 PM Today',
        seats: 1,
        cost: 30,
        verified: false,
        vehicle: 'Alto 800'
    }
];

export async function GET() {
    return NextResponse.json({
        success: true,
        data: mockRides
    });
}
