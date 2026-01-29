import { NextResponse } from 'next/server';

const mockItems = [
    {
        id: 1,
        title: 'Engineering Physics Textbook',
        category: 'Textbooks',
        condition: 'Good',
        owner: 'Rahul K.',
        reputation: 450,
        image: 'https://via.placeholder.com/150?text=Physics+Book',
        status: 'Available',
        dueDate: '7 days'
    },
    {
        id: 2,
        title: 'Scientific Calculator fx-991EX',
        category: 'Electronics',
        condition: 'Like New',
        owner: 'Sneha P.',
        reputation: 620,
        image: 'https://via.placeholder.com/150?text=Calculator',
        status: 'Available',
        dueDate: '1 day'
    },
    {
        id: 3,
        title: 'Arduino Uno Kit',
        category: 'Electronics',
        condition: 'Fair',
        owner: 'Arjun M.',
        reputation: 380,
        image: 'https://via.placeholder.com/150?text=Arduino',
        status: 'Lent',
        dueDate: 'Return in 2 days'
    },
    {
        id: 4,
        title: 'Drafting Tools Set',
        category: 'Supplies',
        condition: 'Good',
        owner: 'Nitha S.',
        reputation: 510,
        image: 'https://via.placeholder.com/150?text=Drafter',
        status: 'Available',
        dueDate: '14 days'
    },
];

export async function GET() {
    return NextResponse.json({
        success: true,
        data: mockItems
    });
}
