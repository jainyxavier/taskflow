import type { IconType } from "react-icons";
import {
    HiOutlineClipboardDocumentList,
    HiOutlineCog6Tooth,
    HiOutlineFlag,
    HiOutlineQueueList,
    HiOutlineRocketLaunch,
    HiOutlineUsers,
} from "react-icons/hi2";

export const PROJECT_NAV_ITEMS: {
    to: string;
    label: string;
    icon: IconType;
}[] = [
    { to: "board", label: "Board", icon: HiOutlineClipboardDocumentList },
    { to: "backlog", label: "Backlog", icon: HiOutlineQueueList },
    { to: "sprints", label: "Sprints", icon: HiOutlineRocketLaunch },
    { to: "epics", label: "Épicos", icon: HiOutlineFlag },
    { to: "members", label: "Membros", icon: HiOutlineUsers },
    { to: "settings", label: "Configurações", icon: HiOutlineCog6Tooth },
];

export const PROJECT_SIDEBAR_WIDTH_CLASS = "w-56";

export function getProjectSectionLabel(pathname: string) {
    const segment = pathname.split("/").filter(Boolean).at(-1) ?? "";
    const match = PROJECT_NAV_ITEMS.find((item) => item.to === segment);
    return match?.label ?? "Board";
}
