// import type { Project } from "@/types/project";
import type {ProjectWithId} from "@/types/project";
interface ProjectProps {
 
  projects: ProjectWithId[];
}
export default function Project({ projects }: ProjectProps) {
  return (
    <section className="project-section w-full py-16" id="projects">
      <div className="mx-auto max-w-6xl px-4">
        {/* Section heading */}
        <div className="mb-10">
          <p className="text-sm font-medium text-gray-500">⊕ Projects</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            My Recent Work
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-dark shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg
"
            >
              {project.liveUrl && (
                <div className="aspect-video w-full bg-gray-100">
                  <iframe
                    src={project.liveUrl}
                    title={`${project.title} Preview`}
                    loading="lazy"
                    className="h-full w-full border-0"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3>{project.title}</h3>

                <p>{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
