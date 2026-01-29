import type { ApiResponse, PaginatedResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

export class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message);
        this.name = 'ApiError';
    }
}

async function fetchApi<T>(
    endpoint: string,
    options?: RequestInit
): Promise<ApiResponse<T>> {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options?.headers,
            },
            ...options,
        });

        const data = await response.json();

        if (!response.ok) {
            throw new ApiError(response.status, data.error || 'Request failed');
        }

        return data;
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }
        throw new ApiError(500, 'Network error occurred');
    }
}

// CampusFlow API
export const campusFlowApi = {
    // Resources
    getResources: (filters?: { category?: string; status?: string }) => {
        const params = new URLSearchParams(filters as any);
        return fetchApi(`/campusflow/resources?${params}`);
    },

    getResource: (id: number) => {
        return fetchApi(`/campusflow/resources/${id}`);
    },

    createResource: (data: any) => {
        return fetchApi(`/campusflow/resources`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    updateResource: (id: number, data: any) => {
        return fetchApi(`/campusflow/resources/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },

    deleteResource: (id: number) => {
        return fetchApi(`/campusflow/resources/${id}`, {
            method: 'DELETE',
        });
    },

    // Reservations
    createReservation: (data: any) => {
        return fetchApi(`/campusflow/reservations`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    getMyReservations: () => {
        return fetchApi(`/campusflow/reservations/my`);
    },

    cancelReservation: (id: number) => {
        return fetchApi(`/campusflow/reservations/${id}`, {
            method: 'DELETE',
        });
    },
};

// ShareSpace API
export const shareSpaceApi = {
    // Skills
    getSkills: (filters?: any) => {
        const params = new URLSearchParams(filters);
        return fetchApi(`/sharespace/skills?${params}`);
    },

    createSkill: (data: any) => {
        return fetchApi(`/sharespace/skills`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    bookSkillSession: (skillId: number, data: any) => {
        return fetchApi(`/sharespace/skills/${skillId}/book`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    // Items
    getItems: (filters?: any) => {
        const params = new URLSearchParams(filters);
        return fetchApi(`/sharespace/items?${params}`);
    },

    createItem: (data: any) => {
        return fetchApi(`/sharespace/items`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    requestItem: (itemId: number, data: any) => {
        return fetchApi(`/sharespace/items/${itemId}/request`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    // Rides
    getRides: (filters?: any) => {
        const params = new URLSearchParams(filters);
        return fetchApi(`/sharespace/rides?${params}`);
    },

    createRide: (data: any) => {
        return fetchApi(`/sharespace/rides`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    joinRide: (rideId: number) => {
        return fetchApi(`/sharespace/rides/${rideId}/join`, {
            method: 'POST',
        });
    },
};

// TaskStream API
export const taskStreamApi = {
    // Projects
    getProjects: () => {
        return fetchApi(`/taskstream/projects`);
    },

    createProject: (data: any) => {
        return fetchApi(`/taskstream/projects`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    getProject: (id: number) => {
        return fetchApi(`/taskstream/projects/${id}`);
    },

    // Tasks
    getTasks: (projectId: number) => {
        return fetchApi(`/taskstream/projects/${projectId}/tasks`);
    },

    createTask: (projectId: number, data: any) => {
        return fetchApi(`/taskstream/projects/${projectId}/tasks`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    updateTask: (projectId: number, taskId: number, data: any) => {
        return fetchApi(`/taskstream/projects/${projectId}/tasks/${taskId}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },

    // Contributions
    getContributions: (projectId: number) => {
        return fetchApi(`/taskstream/projects/${projectId}/contributions`);
    },
};

// AutoFlow API
export const autoFlowApi = {
    // Workflows
    getWorkflows: () => {
        return fetchApi(`/autoflow/workflows`);
    },

    createWorkflow: (data: any) => {
        return fetchApi(`/autoflow/workflows`, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    toggleWorkflow: (id: number) => {
        return fetchApi(`/autoflow/workflows/${id}/toggle`, {
            method: 'POST',
        });
    },

    // Templates
    getTemplates: () => {
        return fetchApi(`/autoflow/templates`);
    },
};

// User/Reputation API
export const userApi = {
    getProfile: () => {
        return fetchApi(`/users/me`);
    },

    getReputation: () => {
        return fetchApi(`/users/reputation`);
    },

    getReputationHistory: () => {
        return fetchApi(`/users/reputation/history`);
    },
};
