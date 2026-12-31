import { isAxiosError } from "axios";
import { api } from "./client";
import type {
    CreateStoryInput,
    ListStoriesParams,
    MoveStoryInput,
    PaginatedStories,
    Story,
} from "../types/story";

export class StoryRequestError extends Error {
    status?: number;

    constructor(message: string, status?: number) {
        super(message);
        this.name = "StoryRequestError";
        this.status = status;
    }
}

function mapStoryError(error: unknown, fallback: string): never {
    if (!isAxiosError(error)) {
        throw new StoryRequestError("Não foi possível conectar ao servidor");
    }

    if (!error.response) {
        throw new StoryRequestError("Não foi possível conectar ao servidor");
    }

    const status = error.response.status;
    const payload = error.response.data as { message?: string | string[] } | undefined;
    const message = Array.isArray(payload?.message)
        ? payload.message.join(", ")
        : typeof payload?.message === "string"
          ? payload.message
          : fallback;

    throw new StoryRequestError(message || fallback, status);
}

export async function listProjectStories(
    projectId: string,
    params: ListStoriesParams = {},
): Promise<PaginatedStories> {
    const { page = 1, limit = 100, search = "", status, sprintId } = params;

    const { data } = await api.get<PaginatedStories>(`/stories/project/${projectId}`, {
        params: {
            page,
            limit: Math.min(limit, 100),
            ...(search.trim() ? { search: search.trim() } : {}),
            ...(status ? { status } : {}),
            ...(sprintId ? { sprintId } : {}),
        },
    });

    return data;
}

export async function createStory(input: CreateStoryInput): Promise<Story> {
    try {
        const { data } = await api.post<Story>("/stories", input);
        return data;
    } catch (error) {
        mapStoryError(error, "Não foi possível criar a story");
    }
}

export async function moveStory(
    storyId: string,
    input: MoveStoryInput,
): Promise<Story> {
    try {
        const { data } = await api.patch<Story>(`/stories/${storyId}/move`, input);
        return data;
    } catch (error) {
        mapStoryError(error, "Erro ao mover story. Tente novamente.");
    }
}
