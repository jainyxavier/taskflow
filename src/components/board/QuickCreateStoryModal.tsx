import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createStory, StoryRequestError } from "../../api/stories";
import { BOARD_COLUMNS } from "../../constants/boardColumns";
import { fieldClassName, labelClassName } from "../../constants/form.constants";
import type { StoryPriority, StoryStatus, StoryType } from "../../types/story";
import {
    STORY_PRIORITY_COLORED_OPTIONS,
    STORY_TYPE_COLORED_OPTIONS,
} from "../../utils/storyDisplay";
import Button from "../Button";
import ColoredSelect from "../ColoredSelect";
import FieldError from "../FieldError";
import Modal from "../Modal";
import RequiredMark from "../RequiredMark";

type QuickCreateStoryModalProps = {
    projectId: string;
    isOpen: boolean;
    initialStatus: StoryStatus;
    onClose: () => void;
};

export default function QuickCreateStoryModal({
    projectId,
    isOpen,
    initialStatus,
    onClose,
}: QuickCreateStoryModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={() => {
                // Form blocks close while submitting via its own Cancel handler;
                // overlay/Escape still allowed when idle.
                onClose();
            }}
        >
            {isOpen ? (
                <QuickCreateStoryForm
                    key={initialStatus}
                    projectId={projectId}
                    initialStatus={initialStatus}
                    onClose={onClose}
                />
            ) : null}
        </Modal>
    );
}

type QuickCreateStoryFormProps = {
    projectId: string;
    initialStatus: StoryStatus;
    onClose: () => void;
};

function QuickCreateStoryForm({
    projectId,
    initialStatus,
    onClose,
}: QuickCreateStoryFormProps) {
    const queryClient = useQueryClient();
    const [title, setTitle] = useState("");
    const [type, setType] = useState<StoryType>("story");
    const [priority, setPriority] = useState<StoryPriority>("medium");
    const [status, setStatus] = useState<StoryStatus>(initialStatus);
    const [error, setError] = useState("");

    const createMutation = useMutation({
        mutationFn: () =>
            createStory({
                title: title.trim(),
                projectId,
                type,
                priority,
                status,
            }),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["stories", projectId] });
            await queryClient.invalidateQueries({
                queryKey: ["project-stats", projectId, "stories"],
            });
            toast.success("Story criada com sucesso");
            onClose();
        },
        onError: (err) => {
            setError(
                err instanceof StoryRequestError
                    ? err.message
                    : "Não foi possível criar a story",
            );
        },
    });

    function handleClose() {
        if (createMutation.isPending) return;
        onClose();
    }

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        setError("");

        if (!title.trim()) {
            setError("Informe o título da story.");
            return;
        }

        createMutation.mutate();
    }

    return (
        <section className="flex flex-col gap-5 sm:gap-6">
            <h2
                id="form-task-title"
                className="pr-12 text-xl font-bold text-[#111827] sm:text-2xl"
            >
                Criar Story
            </h2>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="story-title" className={labelClassName}>
                        Título <RequiredMark />
                    </label>
                    <input
                        id="story-title"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        placeholder="Ex: Como usuário, quero fazer login"
                        className={fieldClassName}
                        disabled={createMutation.isPending}
                        autoFocus
                    />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="story-type" className={labelClassName}>
                            Tipo
                        </label>
                        <ColoredSelect
                            id="story-type"
                            options={STORY_TYPE_COLORED_OPTIONS}
                            value={type}
                            onChange={setType}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="story-priority" className={labelClassName}>
                            Prioridade
                        </label>
                        <ColoredSelect
                            id="story-priority"
                            options={STORY_PRIORITY_COLORED_OPTIONS}
                            value={priority}
                            onChange={setPriority}
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="story-status" className={labelClassName}>
                        Coluna
                    </label>
                    <select
                        id="story-status"
                        value={status}
                        onChange={(event) => setStatus(event.target.value as StoryStatus)}
                        className={fieldClassName}
                        disabled={createMutation.isPending}
                    >
                        {BOARD_COLUMNS.map((column) => (
                            <option key={column.id} value={column.id}>
                                {column.label}
                            </option>
                        ))}
                    </select>
                </div>

                {error && <FieldError message={error} />}

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={createMutation.isPending}
                        className="cursor-pointer rounded-md border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#F3F1FF] disabled:cursor-wait disabled:opacity-70 sm:text-base"
                    >
                        Cancelar
                    </button>
                    <Button
                        type="submit"
                        size="lg"
                        className="w-full sm:w-auto"
                        disabled={createMutation.isPending || !title.trim()}
                    >
                        {createMutation.isPending ? "Criando..." : "Criar Story"}
                    </Button>
                </div>
            </form>
        </section>
    );
}
