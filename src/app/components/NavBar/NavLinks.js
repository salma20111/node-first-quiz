"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import classes from "./NavLinks.module.css";

export default function NavLinks({href, text}) {
    const pathname = usePathname();

    const isActive = pathname === "/" ? pathname === href : pathname.startsWith(href) && href !== "/";

    return (
        <li>
            <Link className={isActive ? classes["active"]: undefined}  href={href}>{text}</Link>
        </li>
    )
}