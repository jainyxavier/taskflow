import { useEffect, useMemo, useState } from "react";
import {
    DndContext,
    DragOverlay,
    PointerSensor,
    closestCorners,
    useSensor,
    useSensors,
    type DragEndEvent,
    type DragStartEvent,
} from "@dnd-kit/core";
import { useQuery } from "@tanstack/react-query";
import { IoIosAdd } from "react-icons/io";
import { listProjectLabels } from "../api/labels";
import { listProjectSprints } from "../api/sprints";
import { listProjectStories } from "../api/stories";
import BoardColumn from "../components/board/BoardColumn";
import BoardFilters, {
    type BoardFiltersState,
} from "../components/board/BoardFilters";
import BoardSkeleton from "../components/board/BoardSkeleton";
import QuickCreateStoryModal from "../components/board/QuickCreateStoryModal";
import StoryCard from "../components/board/StoryCard";
import StoryDetailDrawer from "../components/board/StoryDetailDrawer";
import Button from "../components/Button";
import { BOARD_COLUMNS, BOARD_STATUS_IDS } from "../constants/boardColumns";
import { useMoveStory } from "../hooks/useMoveStory";
import { useProject } from "../hooks/useProject";
import type { Story, StoryStatus } from "../types/story";

const INITIAL_FILTERS: BoardFiltersState = {
    search: "",
    sprintFilter: "all",
    labelIds: [],
    assigneeIds: [],
    types: [],
};

export default function ProjectBoard() {
    const { project } = useProject();
    const [filters, setFilters] = useState<BoardFiltersState>(INITIAL_FILTERS);
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [createStatus, setCreateStatus] = useState<StoryStatus | null>(null);
    const [selectedStory, setSelectedStory] = useState<Story | null>(null);
    const [activeStory, setActiveStory] = useState<Story | null>(null);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            setDebouncedSearch(filters.search.trim());
        }, 300);
        return () => window.clearTimeout(timeoutId);
    }, [filters.search]);

    const sprintsQuery = useQuery({
        queryKey: ["sprints", project.id],
        queryFn: () => listProjectSprints(project.id, { limit: 100 }),
    });

    const labelsQuery = useQuery({
        queryKey: ["labels", project.id],
        queryFn: () => listProjectLabels(project.id),
    });

    const activeSprintId =
        sprintsQuery.data?.data.find((sprint) => sprint.status === "active")?.id ??
        null;

    const serverSprintId =
        filters.sprintFilter === "all"
            ? null
            : filters.sprintFilter === "active"
              ? activeSprintId
              : filters.sprintFilter;

    const storiesQuery = useQuery({
        queryKey: [
            "stories",
            project.id,
            {
                search: debouncedSearch,
                sprintId: serverSprintId,
            },
        ],
        queryFn: () =>
            listProjectStories(project.id, {
                page: 1,
                limit: 100,
                search: debouncedSearch,
                sprintId: serverSprintId,
            }),
        enabled:
            filters.sprintFilter !== "active" ||
            sprintsQuery.isFetched,
    });

    const moveStory = useMoveStory(project.id);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 8 },
        }),
    );

    const assignees = useMemo(
        () =>
            (project.members ?? []).map((member) => ({
                id: member.userId,
                name: member.user.name,
            })),
        [project.members],
    );

    const filteredStories = useMemo(() => {
        const stories = storiesQuery.data?.data ?? [];

        return stories.filter((story) => {
            if (
                filters.types.length > 0 &&
                !filters.types.includes(story.type as BoardFiltersState["types"][number])
            ) {
                return false;
            }

            if (
                filters.assigneeIds.length > 0 &&
                (!story.assigneeId || !filters.assigneeIds.includes(story.assigneeId))
            ) {
                return false;
            }

            if (filters.labelIds.length > 0) {
                const storyLabelIds = (story.labels ?? []).map((label) => label.id);
                const hasLabel = filters.labelIds.some((labelId) =>
                    storyLabelIds.includes(labelId),
                );
                if (!hasLabel) return false;
            }

            return true;
        });
    }, [filters.assigneeIds, filters.labelIds, filters.types, storiesQuery.data?.data]);

    const storiesByStatus = useMemo(() => {
        const grouped = Object.fromEntries(
            BOARD_STATUS_IDS.map((status) => [status, [] as Story[]]),
        ) as Record<StoryStatus, Story[]>;

        for (const story of filteredStories) {
            const status = story.status as StoryStatus;
            if (grouped[status]) {
                grouped[status].push(story);
            }
        }

        return grouped;
    }, [filteredStories]);

    const totalStories = storiesQuery.data?.total ?? filteredStories.length;
    const showEmptyBoard =
        !storiesQuery.isLoading &&
        !storiesQuery.isError &&
        totalStories === 0 &&
        !debouncedSearch &&
        filters.sprintFilter === "all" &&
        filters.labelIds.length === 0 &&
        filters.assigneeIds.length === 0 &&
        filters.types.length === 0;

    function resolveStatusFromOverId(overId: string): StoryStatus | null {
        if (BOARD_STATUS_IDS.includes(overId as StoryStatus)) {
            return overId as StoryStatus;
        }

        const overStory = filteredStories.find((story) => story.id === overId);
        return overStory ? (overStory.status as StoryStatus) : null;
    }

    function handleDragStart(event: DragStartEvent) {
        const story = filteredStories.find((item) => item.id === event.active.id);
        setActiveStory(story ?? null);
    }

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;
        setActiveStory(null);

        if (!over || moveStory.isPending) return;

        const storyId = String(active.id);
        const story = filteredStories.find((item) => item.id === storyId);
        if (!story) return;

        const newStatus = resolveStatusFromOverId(String(over.id));
        if (!newStatus || story.status === newStatus) return;

        const columnStories = storiesByStatus[newStatus] ?? [];
        const order = columnStories.length;

        moveStory.mutate({ id: storyId, status: newStatus, order });
    }

    function handleDragCancel() {
        setActiveStory(null);
    }

    return (
        <div className="flex w-full flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#6B7280] sm:text-base">
                    Arraste stories entre colunas para atualizar o status
                </p>
                <Button
                    className="h-11 w-full px-4 py-0 text-sm sm:w-auto sm:text-sm"
                    onClick={() => setCreateStatus("backlog")}
                >
                    <IoIosAdd size={20} color="#fff" />
                    Criar Story
                </Button>
            </div>

            <BoardFilters
                filters={filters}
                onChange={setFilters}
                sprints={sprintsQuery.data?.data ?? []}
                labels={labelsQuery.data ?? []}
                assignees={assignees}
            />

            {storiesQuery.isLoading && <BoardSkeleton />}

            {storiesQuery.isError && (
                <section className="rounded-2xl border border-red-200 bg-red-50 px-4 py-8 text-center">
                    <p className="mb-3 text-sm text-red-600">
                        Não foi possível carregar o board.
                    </p>
                    <Button onClick={() => void storiesQuery.refetch()}>
                        Tentar novamente
                    </Button>
                </section>
            )}

            {showEmptyBoard && (
                <section className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-[#DDD6FE] bg-gradient-to-b from-[#F5F3FF]/60 to-white px-4 py-16 text-center shadow-sm">
                    <h2 className="text-xl font-bold text-[#111827]">
                        Nenhuma story ainda
                    </h2>
                    <p className="max-w-md text-sm text-[#6B7280]">
                        Crie a primeira story para começar a organizar o trabalho neste
                        board.
                    </p>
                    <Button size="lg" onClick={() => setCreateStatus("backlog")}>
                        <IoIosAdd size={22} color="#fff" />
                        Criar primeira story
                    </Button>
                </section>
            )}

            {!storiesQuery.isLoading && !storiesQuery.isError && !showEmptyBoard && (
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    onDragCancel={handleDragCancel}
                >
                    <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-3">
                        {BOARD_COLUMNS.map((column) => (
                            <BoardColumn
                                key={column.id}
                                column={column}
                                stories={storiesByStatus[column.id] ?? []}
                                projectKey={project.key}
                                onCreateStory={setCreateStatus}
                                onOpenStory={setSelectedStory}
                            />
                        ))}
                    </div>

                    <DragOverlay dropAnimation={null}>
                        {activeStory ? (
                            <div className="w-72 rotate-1 scale-105 opacity-95">
                                <StoryCard
                                    story={activeStory}
                                    projectKey={project.key}
                                    onOpen={() => undefined}
                                />
                            </div>
                        ) : null}
                    </DragOverlay>
                </DndContext>
            )}

            <QuickCreateStoryModal
                projectId={project.id}
                isOpen={createStatus !== null}
                initialStatus={createStatus ?? "backlog"}
                onClose={() => setCreateStatus(null)}
            />

            <StoryDetailDrawer
                story={selectedStory}
                projectKey={project.key}
                onClose={() => setSelectedStory(null)}
            />
        </div>
    );
}
