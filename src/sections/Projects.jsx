import SectionHeading from '../components/SectionHeading';
import CaseStudy from '../components/CaseStudy';
import { PROJECTS } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading id="projects-heading" eyebrow="Projects" title="Selected Work" />

        {PROJECTS.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
