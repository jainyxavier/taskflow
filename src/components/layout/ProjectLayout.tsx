import { Navigate, NavLink, Outlet, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { IoIosLogOut } from "react-icons/io";
import { LuClipboardCheck } from "react-icons/lu";
import { getProject } from "../../api/projects";
import {
    PROJECT_NAV_ITEMS,
    PROJECT_SIDEBAR_WIDTH_CLASS,
} from "../../constants/projectNav";
import { ProjectContext } from "../../hooks/useProject";
import { useAuthTransition } from "../../hooks/useAuthTransition";
import { useAuthStore } from "../../stores/authStore";
import type { ProjectRole } from "../../types/project";
import { logout } from "../../utils/auth";
import { canManageProjectMembers } from "../../utils/projectRoles";
import AuthTransitionOverlay from "../AuthTransitionOverlay";
import Avatar from "../Avatar";
import ProjectSkeleton from "./ProjectSkeleton";

function navClassName({ isActive }: { isActive: boolean }) {
    return [
        "inline-flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
        isActive
            ? "bg-[#EDE9FE] text-[#7C3AED]"
            : "text-[#6B7280] hover:bg-[#F5F3FF] hover:text-[#7C3AED]",
    ].join(" ");
}

export default function ProjectLayout() {
    const { projectId } = useParams<{ projectId: string }>();
    const navigate = useNavigate();
    const currentUserId = useAuthStore((state) => state.user?.id);
    const user = useAuthStore((state) => state.user);
    const hydrateFromStorage = useAuthStore((state) => state.hydrateFromStorage);
    const { isTransitioning, startTransition } = useAuthTransition();

    const { data: project, isLoading, isError } = useQuery({
        queryKey: ["project", projectId],
        queryFn: () => getProject(projectId!),
        enabled: Boolean(projectId),
        retry: false,
    });

    if (!projectId) {
        return <Navigate to="/projects" replace />;
    }

    if (isLoading) {
        return <ProjectSkeleton />;
    }

    if (isError || !project) {
        return <Navigate to="/projects" replace />;
    }

    const membership = project.members?.find((member) => member.userId === currentUserId);
    const userRole: ProjectRole | string = membership?.role || "viewer";
    const canManageMembers = canManageProjectMembers(userRole);

    function handleLogout() {
        startTransition(() => {
            logout();
            hydrateFromStorage();
            navigate("/login", { replace: true });
        });
    }

    return (
        <ProjectContext.Provider value={{ project, userRole, canManageMembers }}>
            {isTransitioning && <AuthTransitionOverlay message="Saindo..." />}

            <div className="flex w-full flex-1 flex-col gap-4 pt-6 md:flex-row md:gap-0 md:pt-0">
                {/* Mobile: horizontal strip */}
                <aside className="mx-auto w-full max-w-325 shrink-0 px-4 sm:px-6 md:hidden">
                    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-sm">
                        <nav
                            className="flex gap-1 overflow-x-auto pb-0.5"
                            aria-label="Navegação do projeto"
                        >
                            {PROJECT_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                                <NavLink
                                    key={to}
                                    to={`/projects/${projectId}/${to}`}
                                    title={label}
                                    className={({ isActive }) =>
                                        [
                                            "inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors",
                                            isActive
                                                ? "bg-[#EDE9FE] text-[#7C3AED]"
                                                : "text-[#6B7280] hover:bg-[#F5F3FF] hover:text-[#7C3AED]",
                                        ].join(" ")
                                    }
                                >
                                    <Icon className="size-5 shrink-0" aria-hidden />
                                    {label}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Desktop: fixed sidebar */}
                <aside
                    className={`fixed inset-y-0 left-0 z-50 hidden ${PROJECT_SIDEBAR_WIDTH_CLASS} flex-col border-r border-[#E5E7EB] bg-white px-3 py-5 md:flex`}
                >
                    <div className="mb-6 flex items-center gap-2 px-2">
                        <div className="flex items-center rounded-md bg-[#7C3AED] p-1.5">
                            <LuClipboardCheck size={22} color="#fff" />
                        </div>
                        <h2 className="text-lg font-bold text-[#111827]">
                            Task<span className="text-[#7C3AED]">Flow</span>
                        </h2>
                    </div>

                    <nav
                        className="flex flex-1 flex-col gap-1 overflow-y-auto"
                        aria-label="Navegação do projeto"
                    >
                        {PROJECT_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                            <NavLink
                                key={to}
                                to={`/projects/${projectId}/${to}`}
                                className={navClassName}
                            >
                                <Icon className="size-5 shrink-0" aria-hidden />
                                <span className="truncate">{label}</span>
                            </NavLink>
                        ))}
                    </nav>

                    <div className="mt-4 border-t border-[#F3F4F6] pt-4">
                        {user && (
                            <div
                                aria-label={`Olá, ${user.name}`}
                                className="mb-3 flex min-w-0 items-center gap-2.5 px-2"
                            >
                                <Avatar name={user.name} size="sm" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-medium text-[#6B7280]">Olá,</p>
                                    <p className="truncate text-sm font-semibold text-[#111827]">
                                        {user.name}
                                    </p>
                                </div>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={isTransitioning}
                            className="inline-flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#6B7280] transition-colors hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:cursor-wait disabled:opacity-70"
                        >
                            <IoIosLogOut className="size-5 shrink-0" />
                            Sair
                        </button>
                    </div>
                </aside>

                <div
                    className={`hidden shrink-0 md:block ${PROJECT_SIDEBAR_WIDTH_CLASS}`}
                    aria-hidden
                />

                <main className="min-w-0 flex-1 px-4 pt-4 sm:px-6 lg:px-8">
                    <div className="mx-auto w-full max-w-325">
                        <Outlet />
                    </div>
                </main>
            </div>
        </ProjectContext.Provider>
    );
}
