type ProjectSectionPlaceholderProps = {
    title: string;
    description: string;
};

export default function ProjectSectionPlaceholder({
    title,
    description,
}: ProjectSectionPlaceholderProps) {
    return (
        <section className="flex min-h-70 flex-col justify-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="sr-only">{title}</h2>
            <p className="max-w-xl text-base text-[#6B7280]">{description}</p>
        </section>
    );
}
