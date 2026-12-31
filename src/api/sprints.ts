import { api } from "./client";
import type { PaginatedSprints } from "../types/sprint";

export async function listProjectSprints(
    projectId: string,
    params: { page?: number; limit?: number } = {},
): Promise<PaginatedSprints> {
    const { page = 1, limit = 100 } = params;

    const { data } = await api.get<PaginatedSprints>(`/sprints/project/${projectId}`, {
        params: { page, limit: Math.min(limit, 100) },
    });

    return data;
}
