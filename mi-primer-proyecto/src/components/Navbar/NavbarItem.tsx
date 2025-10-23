import { NavLink } from "react-router-dom";
import type { SidebarItemProps } from "../../types/Navbar";

export function NavItem({ text, to }: SidebarItemProps) {
  return (
    <NavLink
      to={to ?? ""}
      className={({ isActive }) =>
        `
        relative flex items-center justify-center rounded-full py-2 px-4 gap-2 font-normal cursor-pointer transition-colors group w-fit
          ${isActive ? "bg-yellow-300 text-neutral-700" : "hover:bg-neutral-200/40"}
        `
      }
    >
      <span>{text}</span>
    </NavLink>
  );
}
