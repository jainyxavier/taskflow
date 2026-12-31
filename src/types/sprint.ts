export type SprintStatus = "planned" | "active" | "completed";

export type Sprint = {
    id: string;
    name: string;
    goal: string | null;
    status: SprintStatus | string;
    projectId: string;
    startDate: string | null;
    endDate: string | null;
};

export type PaginatedSprints = {
    data: Sprint[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
};
