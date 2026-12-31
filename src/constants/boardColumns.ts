import type { StoryStatus } from "../types/story";

export type BoardColumnConfig = {
    id: StoryStatus;
    label: string;
    accentClassName: string;
    badgeClassName: string;
    surfaceClassName: string;
    headerDotClassName: string;
};

export const BOARD_COLUMNS: BoardColumnConfig[] = [
    {
        id: "backlog",
        label: "Backlog",
        accentClassName: "border-t-[#9CA3AF]",
        badgeClassName: "bg-[#E5E7EB] text-[#374151]",
        surfaceClassName: "bg-[#F3F4F6]/80",
        headerDotClassName: "bg-[#9CA3AF]",
    },
    {
        id: "todo",
        label: "To Do",
        accentClassName: "border-t-[#3B82F6]",
        badgeClassName: "bg-[#DBEAFE] text-[#1D4ED8]",
        surfaceClassName: "bg-[#EFF6FF]/70",
        headerDotClassName: "bg-[#3B82F6]",
    },
    {
        id: "in_progress",
        label: "In Progress",
        accentClassName: "border-t-[#EAB308]",
        badgeClassName: "bg-[#FEF9C3] text-[#A16207]",
        surfaceClassName: "bg-[#FFFBEB]/80",
        headerDotClassName: "bg-[#EAB308]",
    },
    {
        id: "in_review",
        label: "In Review",
        accentClassName: "border-t-[#7C3AED]",
        badgeClassName: "bg-[#EDE9FE] text-[#6D28D9]",
        surfaceClassName: "bg-[#F5F3FF]/80",
        headerDotClassName: "bg-[#7C3AED]",
    },
    {
        id: "in_qa",
        label: "In QA",
        accentClassName: "border-t-[#F97316]",
        badgeClassName: "bg-[#FFEDD5] text-[#C2410C]",
        surfaceClassName: "bg-[#FFF7ED]/80",
        headerDotClassName: "bg-[#F97316]",
    },
    {
        id: "done",
        label: "Done",
        accentClassName: "border-t-[#22C55E]",
        badgeClassName: "bg-[#DCFCE7] text-[#166534]",
        surfaceClassName: "bg-[#F0FDF4]/80",
        headerDotClassName: "bg-[#22C55E]",
    },
];

export const BOARD_STATUS_IDS = BOARD_COLUMNS.map((column) => column.id);
