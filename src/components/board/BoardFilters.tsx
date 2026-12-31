import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import type { Label } from "../../types/label";
import type { Sprint } from "../../types/sprint";
import type { StoryType } from "../../types/story";
import {
    STORY_TYPE_OPTIONS,
    getStoryTypeDotClassName,
    getStoryTypeFilterClassName,
} from "../../utils/storyDisplay";
import Avatar from "../Avatar";

export type BoardFiltersState = {
    search: string;
    sprintFilter: "all" | "active" | string;
    labelIds: string[];
    assigneeIds: string[];
    types: StoryType[];
};

type AssigneeOption = {
    id: string;
    name: string;
};

type BoardFiltersProps = {
    filters: BoardFiltersState;
    onChange: (next: BoardFiltersState) => void;
    sprints: Sprint[];
    labels: Label[];
    assignees: AssigneeOption[];
};

function toggleValue<T extends string>(list: T[], value: T) {
    return list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value];
}

export default function BoardFilters({
    filters,
    onChange,
    sprints,
    labels,
    assignees,
}: BoardFiltersProps) {
    return (
        <section className="rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-white to-[#FAFAFF] p-4 shadow-sm">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label>
                    <span className="mb-1 block text-xs font-medium text-[#6B7280]">
                        Buscar
                    </span>
                    <span className="relative block">
                        <HiOutlineMagnifyingGlass
                            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-[#9CA3AF]"
                            aria-hidden
                        />
                        <input
                            type="search"
                            value={filters.search}
                            onChange={(event) =>
                                onChange({ ...filters, search: event.target.value })
                            }
                            placeholder="Buscar por título..."
                            aria-label="Buscar stories"
                            className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white pr-3 pl-10 text-sm text-[#111827] outline-none placeholder:text-[#9CA3AF] focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20"
                        />
                    </span>
                </label>

                <label>
                    <span className="mb-1 block text-xs font-medium text-[#6B7280]">
                        Sprint
                    </span>
                    <select
                        value={filters.sprintFilter}
                        onChange={(event) =>
                            onChange({
                                ...filters,
                                sprintFilter: event.target
                                    .value as BoardFiltersState["sprintFilter"],
                            })
                        }
                        className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20"
                    >
                        <option value="all">Todos os sprints</option>
                        <option value="active">Sprint ativo</option>
                        {sprints.map((sprint) => (
                            <option key={sprint.id} value={sprint.id}>
                                {sprint.name}
                                {sprint.status === "active" ? " (ativo)" : ""}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-[#6B7280]">Tipos</p>
                <div className="flex flex-wrap gap-2">
                    {STORY_TYPE_OPTIONS.map((option) => {
                        const active = filters.types.includes(option.value);
                        return (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() =>
                                    onChange({
                                        ...filters,
                                        types: toggleValue(filters.types, option.value),
                                    })
                                }
                                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${getStoryTypeFilterClassName(option.value, active)}`}
                            >
                                <span
                                    className={`size-1.5 rounded-full ${
                                        active
                                            ? "bg-white"
                                            : getStoryTypeDotClassName(option.value)
                                    }`}
                                    aria-hidden
                                />
                                {option.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {(labels.length > 0 || assignees.length > 0) && (
                <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#F3F4F6] pt-4 lg:grid-cols-2">
                    {labels.length > 0 && (
                        <div>
                            <p className="mb-2 text-xs font-medium text-[#6B7280]">
                                Labels
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {labels.map((label) => {
                                    const active = filters.labelIds.includes(label.id);
                                    return (
                                        <button
                                            key={label.id}
                                            type="button"
                                            onClick={() =>
                                                onChange({
                                                    ...filters,
                                                    labelIds: toggleValue(
                                                        filters.labelIds,
                                                        label.id,
                                                    ),
                                                })
                                            }
                                            className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-opacity ${
                                                active
                                                    ? "opacity-100 ring-2 ring-[#7C3AED]/40"
                                                    : "opacity-70"
                                            }`}
                                            style={{
                                                backgroundColor: label.color || "#7C3AED",
                                                color: "#fff",
                                            }}
                                        >
                                            {label.name}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {assignees.length > 0 && (
                        <div>
                            <p className="mb-2 text-xs font-medium text-[#6B7280]">
                                Responsáveis
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {assignees.map((assignee) => {
                                    const active = filters.assigneeIds.includes(
                                        assignee.id,
                                    );
                                    return (
                                        <button
                                            key={assignee.id}
                                            type="button"
                                            onClick={() =>
                                                onChange({
                                                    ...filters,
                                                    assigneeIds: toggleValue(
                                                        filters.assigneeIds,
                                                        assignee.id,
                                                    ),
                                                })
                                            }
                                            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-2.5 py-1.5 text-sm font-semibold transition-colors ${
                                                active
                                                    ? "border-[#7C3AED] bg-[#7C3AED] text-white"
                                                    : "border-[#EDE9FE] bg-[#F5F3FF] text-[#4C1D95] hover:border-[#DDD6FE] hover:bg-[#EDE9FE]"
                                            }`}
                                        >
                                            <Avatar name={assignee.name} size="xs" />
                                            {assignee.name}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}
