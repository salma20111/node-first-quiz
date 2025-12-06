import Link from "next/link";
import classes from "./NavBar.module.css"
import { NAV_DATA } from "@/app/DATA/Nav-Links"
import NavLinks from "./NavLinks";

export default function  NavBar() {
    return (
        <header className={classes["header"]}>
            <h1>
                <Link className={classes["MAC"]} href="/">MAC</Link>
            </h1>

            <nav>
                 <ul className={classes["links"]}>
                    {NAV_DATA.map((link,i) => {
                        const {href, text} = link;

                        return <NavLinks key={i} href={href} text={text} />
                    })}
                 </ul>
            </nav>
        </header>
    )
    
}