import type { ColoredOption } from "../components/ColoredSelect";
import type { StoryPriority, StoryType } from "../types/story";

const TYPE_LABELS: Record<string, string> = {
    story: "Story",
    bug: "Bug",
    task: "Task",
    improvement: "Improvement",
};

const PRIORITY_LABELS: Record<string, string> = {
    lowest: "Lowest",
    low: "Low",
    medium: "Medium",
    high: "High",
    highest: "Highest",
};

/** Badge preenchido no card / drawer */
const TYPE_BADGE_CLASS: Record<string, string> = {
    story: "border-sky-200 bg-sky-50 text-sky-700",
    bug: "border-rose-200 bg-rose-50 text-rose-700",
    task: "border-violet-200 bg-violet-50 text-violet-700",
    improvement: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

const TYPE_DOT_CLASS: Record<string, string> = {
    story: "bg-sky-500",
    bug: "bg-rose-500",
    task: "bg-violet-500",
    improvement: "bg-emerald-500",
};

/** Barra lateral do card */
const TYPE_ACCENT_CLASS: Record<string, string> = {
    story: "bg-sky-500",
    bug: "bg-rose-500",
    task: "bg-violet-500",
    improvement: "bg-emerald-500",
};

/** Chip de filtro: idle / ativo */
const TYPE_FILTER_CLASS: Record<
    string,
    { idle: string; active: string }
> = {
    story: {
        idle: "border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100",
        active: "border-sky-500 bg-sky-500 text-white shadow-sm shadow-sky-200",
    },
    bug: {
        idle: "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100",
        active: "border-rose-500 bg-rose-500 text-white shadow-sm shadow-rose-200",
    },
    task: {
        idle: "border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100",
        active: "border-violet-500 bg-violet-500 text-white shadow-sm shadow-violet-200",
    },
    improvement: {
        idle: "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
        active:
            "border-emerald-500 bg-emerald-500 text-white shadow-sm shadow-emerald-200",
    },
};

const PRIORITY_BADGE_CLASS: Record<string, string> = {
    lowest: "border-[#E5E7EB] bg-[#F9FAFB] text-[#6B7280]",
    low: "border-[#E5E7EB] bg-[#F3F4F6] text-[#4B5563]",
    medium: "border-blue-100 bg-blue-50 text-blue-700",
    high: "border-orange-100 bg-orange-50 text-orange-700",
    highest: "border-red-100 bg-red-50 text-red-700",
};

const PRIORITY_DOT_CLASS: Record<string, string> = {
    lowest: "bg-[#9CA3AF]",
    low: "bg-[#6B7280]",
    medium: "bg-blue-500",
    high: "bg-orange-500",
    highest: "bg-red-500",
};

export function getStoryTypeLabel(type: string) {
    return TYPE_LABELS[type] ?? type;
}

export function getStoryTypeClassName(type: string) {
    return TYPE_BADGE_CLASS[type] ?? "border-[#E5E7EB] bg-[#F3F4F6] text-[#4B5563]";
}

export function getStoryTypeBadgeClassName(type: string) {
    return getStoryTypeClassName(type);
}

export function getStoryTypeDotClassName(type: string) {
    return TYPE_DOT_CLASS[type] ?? "bg-[#9CA3AF]";
}

export function getStoryTypeAccentClassName(type: string) {
    return TYPE_ACCENT_CLASS[type] ?? "bg-[#9CA3AF]";
}

export function getStoryTypeFilterClassName(type: string, active: boolean) {
    const styles = TYPE_FILTER_CLASS[type] ?? {
        idle: "border-[#E5E7EB] bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]",
        active: "border-[#7C3AED] bg-[#7C3AED] text-white",
    };
    return active ? styles.active : styles.idle;
}

export function getStoryPriorityLabel(priority: string) {
    return PRIORITY_LABELS[priority] ?? priority;
}

export function getStoryPriorityClassName(priority: string) {
    return (
        {
            lowest: "text-[#9CA3AF]",
            low: "text-[#6B7280]",
            medium: "text-[#2563EB]",
            high: "text-[#EA580C]",
            highest: "text-[#DC2626]",
        }[priority] ?? "text-[#6B7280]"
    );
}

export function getStoryPriorityBadgeClassName(priority: string) {
    return (
        PRIORITY_BADGE_CLASS[priority] ??
        "border-[#E5E7EB] bg-[#F3F4F6] text-[#4B5563]"
    );
}

export function getStoryPriorityDotClassName(priority: string) {
    return PRIORITY_DOT_CLASS[priority] ?? "bg-[#9CA3AF]";
}

export function getStoryDisplayKey(projectKey: string, storyId: string) {
    return `${projectKey}-${storyId.slice(0, 4).toUpperCase()}`;
}

export const STORY_TYPE_OPTIONS: { value: StoryType; label: string }[] = [
    { value: "story", label: "Story" },
    { value: "bug", label: "Bug" },
    { value: "task", label: "Task" },
    { value: "improvement", label: "Improvement" },
];

export const STORY_PRIORITY_OPTIONS: { value: StoryPriority; label: string }[] = [
    { value: "lowest", label: "Lowest" },
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
    { value: "highest", label: "Highest" },
];

export const STORY_TYPE_COLORED_OPTIONS: ColoredOption<StoryType>[] = [
    {
        value: "story",
        label: "Story",
        dotClass: "bg-sky-500",
        fieldClass: "border-sky-400 bg-sky-50 focus:border-sky-500",
    },
    {
        value: "bug",
        label: "Bug",
        dotClass: "bg-rose-500",
        fieldClass: "border-rose-400 bg-rose-50 focus:border-rose-500",
    },
    {
        value: "task",
        label: "Task",
        dotClass: "bg-violet-500",
        fieldClass: "border-violet-400 bg-violet-50 focus:border-violet-500",
    },
    {
        value: "improvement",
        label: "Improvement",
        dotClass: "bg-emerald-500",
        fieldClass: "border-emerald-400 bg-emerald-50 focus:border-emerald-500",
    },
];

export const STORY_PRIORITY_COLORED_OPTIONS: ColoredOption<StoryPriority>[] = [
    {
        value: "lowest",
        label: "Lowest",
        dotClass: "bg-[#9CA3AF]",
        fieldClass: "border-[#D1D5DB] bg-[#F9FAFB] focus:border-[#9CA3AF]",
    },
    {
        value: "low",
        label: "Low",
        dotClass: "bg-[#6B7280]",
        fieldClass: "border-[#D1D5DB] bg-[#F3F4F6] focus:border-[#6B7280]",
    },
    {
        value: "medium",
        label: "Medium",
        dotClass: "bg-blue-500",
        fieldClass: "border-blue-400 bg-blue-50 focus:border-blue-500",
    },
    {
        value: "high",
        label: "High",
        dotClass: "bg-orange-500",
        fieldClass: "border-orange-400 bg-orange-50 focus:border-orange-500",
    },
    {
        value: "highest",
        label: "Highest",
        dotClass: "bg-red-500",
        fieldClass: "border-red-400 bg-red-50 focus:border-red-500",
    },
];
