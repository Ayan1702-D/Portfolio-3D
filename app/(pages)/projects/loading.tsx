import { PROJECTS } from "@/data/projects";

export default function ProjectsLoading() {
  return (
    <div className="projects-page">
      <p className="sr-only" role="status">Loading projects…</p>
      <div aria-hidden="true" className="project-skeleton">
        <section className="projects-hero site-container">
          <div className="w-full max-w-xl">
            <div className="skeleton-block mb-5 h-3 w-36" />
            <div className="skeleton-block mb-3 h-14 w-2/3" />
            <div className="skeleton-block mb-5 h-14 w-4/5" />
            <div className="skeleton-block h-4 w-full" />
          </div>
          <div className="projects-total"><div className="skeleton-block h-16 w-20" /></div>
        </section>
        <section className="projects-content site-container">
          <div className="projects-toolbar">
            <div className="skeleton-block h-12 w-48" />
            <div className="skeleton-block h-9 w-full max-w-sm" />
          </div>
          <div className="work-grid">
            {PROJECTS.map(({ id }) => (
              <div className="work-card" key={id}>
                <div className="work-card-image skeleton-block" />
                <div className="work-card-content space-y-3">
                  <div className="skeleton-block h-3 w-24" />
                  <div className="skeleton-block h-6 w-3/4" />
                  <div className="skeleton-block h-4 w-full" />
                  <div className="skeleton-block h-5 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
