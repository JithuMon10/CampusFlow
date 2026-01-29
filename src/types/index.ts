// Resource types
export type ResourceStatus = 'available' | 'partial' | 'occupied';
export type ResourceCategory = 'Study Spaces' | 'Equipment' | 'Facilities' | 'Services';

export interface Resource {
    id: number;
    name: string;
    category: ResourceCategory;
    status: ResourceStatus;
    available: number;
    total: number;
    location?: string;
    description?: string;
    qrCode?: string;
    lastUpdated?: Date;
}

export interface Reservation {
    id: number;
    resourceId: number;
    userId: number;
    startTime: Date;
    endTime: Date;
    status: 'pending' | 'active' | 'completed' | 'cancelled';
    estimatedArrival?: number; // minutes
}

// User types
export interface User {
    id: number;
    name: string;
    email: string;
    reputation: number;
    role: 'student' | 'faculty' | 'admin';
    createdAt: Date;
}

export interface ReputationHistory {
    id: number;
    userId: number;
    action: string;
    points: number;
    module: 'campusflow' | 'sharespace' | 'taskstream' | 'autoflow';
    createdAt: Date;
}

// ShareSpace types
export interface Skill {
    id: number;
    userId: number;
    title: string;
    category: string;
    type: 'teach' | 'learn';
    level: 'beginner' | 'intermediate' | 'advanced';
    credits: number;
    rating: number;
    status: 'active' | 'inactive';
}

export interface Item {
    id: number;
    ownerId: number;
    name: string;
    category: string;
    description: string;
    images?: string[];
    status: 'available' | 'lent' | 'unavailable';
    condition: 'new' | 'good' | 'fair' | 'poor';
}

export interface LendingRequest {
    id: number;
    itemId: number;
    borrowerId: number;
    startDate: Date;
    endDate: Date;
    status: 'pending' | 'approved' | 'active' | 'returned' | 'rejected';
}

export interface Ride {
    id: number;
    driverId: number;
    from: string;
    to: string;
    departureTime: Date;
    availableSeats: number;
    cost: number;
    status: 'open' | 'full' | 'completed' | 'cancelled';
    passengers?: number[];
}

// TaskStream types
export interface Project {
    id: number;
    name: string;
    description: string;
    ownerId: number;
    members: number[];
    status: 'active' | 'completed' | 'archived';
    createdAt: Date;
    deadline?: Date;
}

export interface Task {
    id: number;
    projectId: number;
    title: string;
    description: string;
    assigneeId?: number;
    status: 'todo' | 'in-progress' | 'blocked' | 'done';
    difficulty: 'low' | 'medium' | 'high';
    dependencies?: number[];
    dueDate?: Date;
}

export interface Contribution {
    userId: number;
    projectId: number;
    tasksCompleted: number;
    messagesCount: number;
    filesUploaded: number;
    qualityRating: number;
    percentage: number;
}

// AutoFlow types
export interface Workflow {
    id: number;
    name: string;
    description: string;
    createdBy: number;
    trigger: WorkflowTrigger;
    conditions?: WorkflowCondition[];
    actions: WorkflowAction[];
    status: 'active' | 'inactive';
    usageCount: number;
}

export interface WorkflowTrigger {
    type: 'form_submitted' | 'time_based' | 'status_changed' | 'location_entered';
    config: Record<string, any>;
}

export interface WorkflowCondition {
    type: 'user_check' | 'value_comparison' | 'availability_check';
    config: Record<string, any>;
}

export interface WorkflowAction {
    type: 'send_notification' | 'update_status' | 'create_task' | 'book_resource' | 'send_email';
    config: Record<string, any>;
}

// API Response types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
}
