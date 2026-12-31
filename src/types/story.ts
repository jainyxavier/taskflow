export type StoryStatus =
    | "backlog"
    | "todo"
    | "in_progress"
    | "in_review"
    | "in_qa"
    | "done";

export type StoryPriority = "lowest" | "low" | "medium" | "high" | "highest";

export type StoryType = "story" | "bug" | "task" | "improvement";

export type StoryAssignee = {
    id: string;
    name: string;
    email?: string;
};

export type StoryLabel = {
    id: string;
    name: string;
    color: string;
};

export type Story = {
    id: string;
    title: string;
    description: string | null;
    status: StoryStatus | string;
    type: StoryType | string;
    priority: StoryPriority | string;
    storyPoints: number | null;
    projectId: string;
    epicId: string | null;
    sprintId: string | null;
    assigneeId: string | null;
    assignee: StoryAssignee | null;
    labels: StoryLabel[];
    order: number;
    createdAt: string;
};

export type PaginatedStories = {
    data: Story[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
};

export type ListStoriesParams = {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    sprintId?: string | null;
};

export type CreateStoryInput = {
    title: string;
    projectId: string;
    type?: StoryType;
    priority?: StoryPriority;
    status?: StoryStatus;
};

export type MoveStoryInput = {
    status?: StoryStatus;
    order?: number;
    sprintId?: string | null;
};
