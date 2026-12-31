import { api } from "./client";
import type { Label } from "../types/label";

export async function listProjectLabels(projectId: string): Promise<Label[]> {
    const { data } = await api.get<Label[]>(`/labels/project/${projectId}`);
    return data;
}
