import { PROJECT_SIDEBAR_WIDTH_CLASS } from "../../constants/projectNav";

export default function ProjectSkeleton() {
    return (
        <div
            className="flex w-full flex-1 flex-col gap-4 pt-6 md:flex-row md:gap-0 md:pt-0"
            aria-busy="true"
            aria-label="Carregando projeto"
        >
            <aside className="mx-auto w-full max-w-325 px-4 sm:px-6 md:hidden">
                <div className="flex gap-2 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-sm">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-10 w-24 shrink-0 animate-pulse rounded-xl bg-[#F3F4F6]"
                        />
                    ))}
                </div>
            </aside>

            <aside
                className={`fixed inset-y-0 left-0 z-50 hidden ${PROJECT_SIDEBAR_WIDTH_CLASS} flex-col border-r border-[#E5E7EB] bg-white px-3 py-5 md:flex`}
            >
                <div className="mb-6 flex items-center gap-2 px-2">
                    <div className="size-9 animate-pulse rounded-md bg-[#EDE9FE]" />
                    <div className="h-5 w-24 animate-pulse rounded bg-[#F3F4F6]" />
                </div>
                <div className="flex flex-1 flex-col gap-1">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-10 w-full animate-pulse rounded-xl bg-[#F3F4F6]"
                        />
                    ))}
                </div>
                <div className="mt-4 border-t border-[#F3F4F6] pt-4">
                    <div className="mb-3 flex items-center gap-2 px-2">
                        <div className="size-8 animate-pulse rounded-full bg-[#EDE9FE]" />
                        <div className="h-8 w-24 animate-pulse rounded bg-[#F3F4F6]" />
                    </div>
                    <div className="h-10 w-full animate-pulse rounded-xl bg-[#F3F4F6]" />
                </div>
            </aside>

            <div
                className={`hidden shrink-0 md:block ${PROJECT_SIDEBAR_WIDTH_CLASS}`}
                aria-hidden
            />

            <section className="mx-auto flex min-w-0 w-full max-w-325 flex-1 flex-col gap-4 px-4 sm:px-6 md:mt-2 md:px-6 lg:px-8">
                <div className="h-8 w-48 animate-pulse rounded-md bg-[#F3F4F6]" />
                <div className="h-4 w-full max-w-md animate-pulse rounded-md bg-[#F3F4F6]" />
                <div className="mt-4 h-40 w-full animate-pulse rounded-xl bg-[#F3F4F6]" />
            </section>
        </div>
    );
}
