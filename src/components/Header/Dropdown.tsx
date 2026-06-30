import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Menu } from "@/types/Menu";

interface DropdownProps {
  menuItem: Menu;
  isActive?: boolean;
}

const Dropdown = ({ menuItem, isActive = false }: DropdownProps) => {
  const [dropdownToggler, setDropdownToggler] = useState(false);
  const pathUrl = usePathname();
  const submenu = menuItem.submenu ?? [];

  return (
    <li
      className="minimal-header__dropdown group relative list-none"
      onClick={() => setDropdownToggler(!dropdownToggler)}
    >
      <a
        href="#"
        className={`minimal-header__link flex items-center gap-1 ${
          isActive || pathUrl.includes(menuItem.title) ? "is-active" : ""
        }`}
      >
        {menuItem.title}
        <ChevronDown size={14} />
      </a>

      <ul
        className={`dropdown ${dropdownToggler ? "flex" : ""} xl:group-hover:translate-y-0`}
      >
        {submenu.map((item) => (
          <li key={item.id}>
            <Link
              href={item.path ?? "/"}
              className={pathUrl === item.path ? "text-dark" : ""}
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
};

export default Dropdown;
