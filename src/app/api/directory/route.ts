import { NextResponse } from 'next/server';
import { generateMockStudents } from '@/lib/mockData';
import type { ApiResponse } from '@/types';

// Generate 100 students once
const allStudents = generateMockStudents(100);

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get('q')?.toLowerCase() || '';
        const studentClass = searchParams.get('class');
        const skill = searchParams.get('skill');

        let filteredStudents = [...allStudents];

        if (query) {
            filteredStudents = filteredStudents.filter(student =>
                student.name.toLowerCase().includes(query) ||
                student.place.toLowerCase().includes(query) ||
                student.hobbies.some(h => h.toLowerCase().includes(query))
            );
        }

        if (studentClass && studentClass !== 'all') {
            filteredStudents = filteredStudents.filter(student =>
                student.class === studentClass
            );
        }

        if (skill && skill !== 'all') {
            filteredStudents = filteredStudents.filter(student =>
                student.technicalSkills.some(s => s.toLowerCase() === skill.toLowerCase()) ||
                student.familiarWith.some(s => s.toLowerCase() === skill.toLowerCase())
            );
        }

        const response: ApiResponse<any[]> = {
            success: true,
            data: filteredStudents,
            message: `Found ${filteredStudents.length} students`
        };

        return NextResponse.json(response);
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to fetch students' },
            { status: 500 }
        );
    }
}
