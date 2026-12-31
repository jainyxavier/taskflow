import type { Story } from "../../types/story";
import {
    getStoryDisplayKey,
    getStoryPriorityBadgeClassName,
    getStoryPriorityDotClassName,
    getStoryPriorityLabel,
    getStoryTypeBadgeClassName,
    getStoryTypeDotClassName,
    getStoryTypeLabel,
} from "../../utils/storyDisplay";

type StoryDetailDrawerProps = {
    story: Story | null;
    projectKey: string;
    onClose: () => void;
};

export default function StoryDetailDrawer({
    story,
    projectKey,
    onClose,
}: StoryDetailDrawerProps) {
    if (!story) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <button
                type="button"
                className="absolute inset-0 bg-[#111827]/40 backdrop-blur-sm"
                aria-label="Fechar detalhe da story"
                onClick={onClose}
            />

            <aside
                role="dialog"
                aria-modal="true"
                aria-labelledby="story-detail-title"
                className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E5E7EB] bg-white shadow-xl"
            >
                <header className="flex items-start justify-between gap-3 border-b border-[#E5E7EB] px-5 py-4">
                    <div>
                        <p className="text-xs font-bold tracking-wide text-[#7C3AED]">
                            {getStoryDisplayKey(projectKey, story.id)}
                        </p>
                        <h2
                            id="story-detail-title"
                            className="mt-1 text-lg font-bold text-[#111827]"
                        >
                            {story.title}
                        </h2>
                        <div className="mt-3 flex flex-wrap gap-2">
                            <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${getStoryTypeBadgeClassName(story.type)}`}
                            >
                                <span
                                    className={`size-1.5 rounded-full ${getStoryTypeDotClassName(story.type)}`}
                                    aria-hidden
                                />
                                {getStoryTypeLabel(story.type)}
                            </span>
                            <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${getStoryPriorityBadgeClassName(story.priority)}`}
                            >
                                <span
                                    className={`size-1.5 rounded-full ${getStoryPriorityDotClassName(story.priority)}`}
                                    aria-hidden
                                />
                                {getStoryPriorityLabel(story.priority)}
                            </span>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer rounded-md px-2 py-1 text-sm font-medium text-[#6B7280] hover:bg-[#F3F1FF] hover:text-[#7C3AED]"
                    >
                        Fechar
                    </button>
                </header>

                <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-5">
                    <p className="rounded-xl border border-[#EDE9FE] bg-[#F5F3FF] px-3 py-2.5 text-sm text-[#6B7280]">
                        O detalhe completo da story será implementado no CARD-7. Por
                        enquanto, este drawer confirma o clique no card.
                    </p>

                    <dl className="grid grid-cols-2 gap-3 text-sm">
                        <div className="rounded-xl border border-[#F3F4F6] bg-[#FAFAFA] px-3 py-2.5">
                            <dt className="text-[#9CA3AF]">Status</dt>
                            <dd className="mt-0.5 font-medium text-[#111827]">
                                {story.status}
                            </dd>
                        </div>
                        <div className="rounded-xl border border-[#F3F4F6] bg-[#FAFAFA] px-3 py-2.5">
                            <dt className="text-[#9CA3AF]">Responsável</dt>
                            <dd className="mt-0.5 font-semibold text-[#4C1D95]">
                                {story.assignee?.name ?? "Não atribuído"}
                            </dd>
                        </div>
                    </dl>

                    {story.description && (
                        <div>
                            <h3 className="mb-1 text-sm font-semibold text-[#111827]">
                                Descrição
                            </h3>
                            <p className="whitespace-pre-wrap text-sm text-[#6B7280]">
                                {story.description}
                            </p>
                        </div>
                    )}
                </div>
            </aside>
        </div>
    );
}
