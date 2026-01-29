import { NextResponse } from 'next/server';
import type { ApiResponse } from '@/types';

const mockSkills = [
    {
        id: 1,
        title: 'Python Programming',
        category: 'Programming',
        type: 'teach',
        level: 'advanced',
        credits: 2,
        rating: 4.8,
        userName: 'Sarah Johnson',
        userReputation: 580,
        description: 'Data structures, algorithms, and machine learning basics.',
        availability: ['Mon 4-6 PM', 'Wed 3-5 PM'],
    },
    {
        id: 2,
        title: 'Organic Chemistry',
        category: 'Science',
        type: 'teach',
        level: 'intermediate',
        credits: 2,
        rating: 4.5,
        userName: 'Mike Chen',
        userReputation: 420,
        description: 'Help with reactions, mechanisms, and lab techniques.',
        availability: ['Tue 5-7 PM', 'Thu 4-6 PM'],
    },
    {
        id: 3,
        title: 'Spanish Conversation',
        category: 'Languages',
        type: 'teach',
        level: 'beginner',
        credits: 1,
        rating: 4.9,
        userName: 'Lisa Garcia',
        userReputation: 650,
        description: 'Native speaker offering conversational practice sessions.',
        availability: ['Mon-Fri 6-8 PM'],
    },
    {
        id: 4,
        title: 'Calculus II',
        category: 'Mathematics',
        type: 'learn',
        level: 'intermediate',
        credits: 2,
        rating: 0,
        userName: 'John Smith',
        userReputation: 310,
        description: 'Need help with integration techniques and series.',
        availability: ['Flexible'],
    },
    {
        id: 5,
        title: 'UI/UX Design',
        category: 'Design',
        type: 'teach',
        level: 'intermediate',
        credits: 2,
        rating: 4.7,
        userName: 'Emma Wilson',
        userReputation: 490,
        description: 'Figma, prototyping, and design principles.',
        availability: ['Sat 10 AM-12 PM', 'Sun 2-4 PM'],
    },
    {
        id: 6,
        title: 'Guitar Basics',
        category: 'Music',
        type: 'teach',
        level: 'beginner',
        credits: 1,
        rating: 4.6,
        userName: 'Alex Davis',
        userReputation: 380,
        description: 'Learn chords, strumming patterns, and basic songs.',
        availability: ['Wed 7-9 PM', 'Sat 3-5 PM'],
    },
];

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const type = searchParams.get('type');

    let filteredSkills = [...mockSkills];

    if (category && category !== 'All') {
        filteredSkills = filteredSkills.filter(s => s.category === category);
    }

    if (type && type !== 'all') {
        filteredSkills = filteredSkills.filter(s => s.type === type);
    }

    return NextResponse.json({
        success: true,
        data: filteredSkills
    });
}
