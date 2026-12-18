import Project from "./Project";
import SectionHeading from "./SectionHeading";
import { projects } from "../data";

// first two cards are featured (7/5 split), the rest sit three to a row
const spanFor = (index: number) =>
  index === 0 ? "lg:col-span-7" : index === 1 ? "lg:col-span-5" : "lg:col-span-4";

const Projects = () => (
  <section id="projects" className="mx-auto max-w-7xl px-5 py-24 md:px-12">
    <SectionHeading index="02" label="Projects" title="Things I've built." />

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
      {projects.map((project, index) => (
        <Project
          key={project.name}
          {...project}
          featured={index < 2}
          className={spanFor(index)}
          delay={(index % 3) * 0.08}
        />
      ))}
    </div>
  </section>
);

export default Projects;
