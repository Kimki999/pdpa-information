import Image from "next/image";
import Header from "./components/navigateBar"
import Body from "./components/body";
import Footer from "./components/footer";

export default function Home() {
  return (
    <main className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen">

      <Header></Header>

      <Body></Body>

      <Footer></Footer>

    </main>
  );
}
