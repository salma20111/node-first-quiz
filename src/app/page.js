import Image from "next/image";
import classes from "./page.module.css";
import Welcome from "./components/Home/welcome";

export default function Home() {
  return (
    <h1>
      <Welcome />
    </h1>
  );
}
