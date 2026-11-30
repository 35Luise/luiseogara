import ProjectCard from './ProjectCard';

export default function ProjectGrid({ projects }) {
    return (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
                <ProjectCard
                    key={project.title}
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    website={project.website}
                />
            ))}
        </div>
    );
}