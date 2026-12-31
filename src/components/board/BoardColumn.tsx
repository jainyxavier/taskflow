import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { IoIosAdd } from "react-icons/io";
import type { BoardColumnConfig } from "../../constants/boardColumns";
import type { Story } from "../../types/story";
import StoryCard from "./StoryCard";

type BoardColumnProps = {
    column: BoardColumnConfig;
    stories: Story[];
    projectKey: string;
    onCreateStory: (status: BoardColumnConfig["id"]) => void;
    onOpenStory: (story: Story) => void;
};

export default function BoardColumn({
    column,
    stories,
    projectKey,
    onCreateStory,
    onOpenStory,
}: BoardColumnProps) {
    const { setNodeRef, isOver } = useDroppable({ id: column.id });

    return (
        <section
            ref={setNodeRef}
            className={`flex h-full min-h-[28rem] w-72 shrink-0 flex-col rounded-2xl border border-[#E5E7EB] border-t-4 shadow-sm transition-all duration-200 ${column.accentClassName} ${column.surfaceClassName} ${
                isOver
                    ? "scale-[1.01] bg-white ring-2 ring-[#7C3AED]/25 ring-offset-2"
                    : ""
            }`}
        >
            <header className="flex items-center justify-between gap-2 px-3 pt-3 pb-2">
                <div className="flex min-w-0 items-center gap-2">
                    <span
                        className={`size-2 shrink-0 rounded-full ${column.headerDotClassName}`}
                        aria-hidden
                    />
                    <h3 className="truncate text-sm font-semibold text-[#111827]">
                        {column.label}
                    </h3>
                </div>
                <span
                    className={`inline-flex min-w-6 items-center justify-center rounded-full px-2 py-0.5 text-xs font-semibold ${column.badgeClassName}`}
                >
                    {stories.length}
                </span>
            </header>

            <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-3 pb-2">
                <SortableContext
                    items={stories.map((story) => story.id)}
                    strategy={verticalListSortingStrategy}
                >
                    {stories.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-[#D1D5DB]/80 bg-white/60 px-3 py-8 text-center text-xs text-[#9CA3AF]">
                            Arraste uma story aqui
                        </div>
                    ) : (
                        stories.map((story) => (
                            <StoryCard
                                key={story.id}
                                story={story}
                                projectKey={projectKey}
                                onOpen={onOpenStory}
                            />
                        ))
                    )}
                </SortableContext>
            </div>

            <div className="border-t border-[#E5E7EB]/80 p-2">
                <button
                    type="button"
                    onClick={() => onCreateStory(column.id)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-lg px-2 py-2 text-sm font-medium text-[#7C3AED] transition-colors hover:bg-white/80"
                >
                    <IoIosAdd size={18} />
                    Criar Story
                </button>
            </div>
        </section>
    );
}
