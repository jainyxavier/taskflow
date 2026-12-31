import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { moveStory, StoryRequestError } from "../api/stories";
import type { PaginatedStories, StoryStatus } from "../types/story";

type MoveVariables = {
    id: string;
    status: StoryStatus;
    order?: number;
};

export function useMoveStory(projectId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, status, order }: MoveVariables) =>
            moveStory(id, { status, order }),
        onMutate: async ({ id, status, order }) => {
            await queryClient.cancelQueries({ queryKey: ["stories", projectId] });

            const previousQueries = queryClient.getQueriesData<PaginatedStories>({
                queryKey: ["stories", projectId],
            });

            queryClient.setQueriesData<PaginatedStories>(
                { queryKey: ["stories", projectId] },
                (old) => {
                    if (!old) return old;
                    return {
                        ...old,
                        data: old.data.map((story) =>
                            story.id === id
                                ? {
                                      ...story,
                                      status,
                                      ...(typeof order === "number" ? { order } : {}),
                                  }
                                : story,
                        ),
                    };
                },
            );

            return { previousQueries };
        },
        onError: (error, _variables, context) => {
            if (context?.previousQueries) {
                for (const [queryKey, data] of context.previousQueries) {
                    queryClient.setQueryData(queryKey, data);
                }
            }

            toast.error(
                error instanceof StoryRequestError
                    ? error.message
                    : "Erro ao mover story. Tente novamente.",
            );
        },
        onSettled: () => {
            void queryClient.invalidateQueries({ queryKey: ["stories", projectId] });
            void queryClient.invalidateQueries({
                queryKey: ["project-stats", projectId, "stories"],
            });
        },
    });
}
