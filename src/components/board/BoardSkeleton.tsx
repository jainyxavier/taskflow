import { BOARD_COLUMNS } from "../../constants/boardColumns";

export default function BoardSkeleton() {
    return (
        <div
            className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-3"
            aria-busy="true"
            aria-label="Carregando board"
        >
            {BOARD_COLUMNS.map((column) => (
                <div
                    key={column.id}
                    className={`flex h-[28rem] w-72 shrink-0 flex-col gap-3 rounded-2xl border border-[#E5E7EB] border-t-4 p-3 ${column.accentClassName} ${column.surfaceClassName}`}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div
                                className={`size-2 rounded-full ${column.headerDotClassName}`}
                            />
                            <div className="h-4 w-20 animate-pulse rounded bg-white/70" />
                        </div>
                        <div className="h-5 w-8 animate-pulse rounded-full bg-white/70" />
                    </div>
                    {Array.from({ length: 3 }).map((_, cardIndex) => (
                        <div
                            key={cardIndex}
                            className="h-24 animate-pulse rounded-xl border border-[#E5E7EB]/60 bg-white/80"
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}
