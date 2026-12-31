import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Avatar from "../Avatar";
import type { Story } from "../../types/story";
import {
    getStoryDisplayKey,
    getStoryPriorityBadgeClassName,
    getStoryPriorityDotClassName,
    getStoryPriorityLabel,
    getStoryTypeAccentClassName,
    getStoryTypeBadgeClassName,
    getStoryTypeDotClassName,
    getStoryTypeLabel,
} from "../../utils/storyDisplay";

type StoryCardProps = {
    story: Story;
    projectKey: string;
    onOpen: (story: Story) => void;
};

export default function StoryCard({ story, projectKey, onOpen }: StoryCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: story.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <button
            type="button"
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={() => {
                if (!isDragging) onOpen(story);
            }}
            className={`group flex w-full cursor-grab overflow-hidden rounded-xl border border-[#E5E7EB] bg-white text-left shadow-sm transition-all duration-200 active:cursor-grabbing ${
                isDragging
                    ? "opacity-70 shadow-xl ring-2 ring-[#7C3AED]/25"
                    : "hover:-translate-y-0.5 hover:border-[#DDD6FE] hover:shadow-md"
            }`}
        >
            <span
                className={`w-1 shrink-0 self-stretch ${getStoryTypeAccentClassName(story.type)}`}
                aria-hidden
            />

            <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3">
                <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-bold tracking-wide text-[#7C3AED]">
                        {getStoryDisplayKey(projectKey, story.id)}
                    </span>
                    <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${getStoryTypeBadgeClassName(story.type)}`}
                    >
                        <span
                            className={`size-1.5 rounded-full ${getStoryTypeDotClassName(story.type)}`}
                            aria-hidden
                        />
                        {getStoryTypeLabel(story.type)}
                    </span>
                </div>

                <h4 className="line-clamp-2 text-sm leading-snug font-semibold text-[#111827]">
                    {story.title}
                </h4>

                {story.labels?.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {story.labels.map((label) => (
                            <span
                                key={label.id}
                                className="inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium text-white"
                                style={{ backgroundColor: label.color || "#7C3AED" }}
                            >
                                {label.name}
                            </span>
                        ))}
                    </div>
                )}

                <div className="mt-auto flex items-center justify-between gap-2 pt-0.5">
                    <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${getStoryPriorityBadgeClassName(story.priority)}`}
                    >
                        <span
                            className={`size-1.5 rounded-full ${getStoryPriorityDotClassName(story.priority)}`}
                            aria-hidden
                        />
                        {getStoryPriorityLabel(story.priority)}
                    </span>

                    <div className="flex min-w-0 items-center gap-2">
                        {typeof story.storyPoints === "number" && (
                            <span className="rounded-md bg-[#F3F1FF] px-1.5 py-0.5 text-[11px] font-semibold text-[#7C3AED]">
                                {story.storyPoints} pts
                            </span>
                        )}
                        {story.assignee && (
                            <span
                                className="inline-flex max-w-[9rem] items-center gap-1.5 rounded-full border border-[#EDE9FE] bg-[#F5F3FF] py-0.5 pr-2 pl-0.5"
                                title={story.assignee.name}
                            >
                                <Avatar name={story.assignee.name} size="xs" />
                                <span className="truncate text-[11px] font-semibold text-[#4C1D95]">
                                    {story.assignee.name}
                                </span>
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </button>
    );
}
