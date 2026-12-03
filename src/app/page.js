import Navbar from "./component/navbar";
import Hero from "./component/hero";
import TechnicalSkill from "./component/technicalskill";
import Technologies from "./component/technologies";
import Project from "./component/project";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TechnicalSkill />
      <Technologies />
      <Project />
    </>
  );
}
