import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import {
  experienceFilters,
  experienceProjects,
  getArticleForProject,
  type ExperienceFilter,
} from "../data/articles";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ProjectCard } from "./units/ProjectCard";

function HighlightImage({
  src,
  alt,
  to,
}: {
  src: string;
  alt: string;
  to?: string;
}) {
  const picture = (
    <motion.div
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.35 }}
      style={{
        borderRadius: "14px",
        overflow: "hidden",
        border: "1px solid #ebebeb",
        boxShadow: "0 12px 40px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)",
        height: "420px",
        backgroundColor: "#ffffff",
      }}
    >
      <ImageWithFallback src={src} alt={alt} className="w-full h-full object-cover" />
    </motion.div>
  );

  if (!to) return picture;

  return (
    <Link to={to} aria-label={alt} style={{ display: "block", textDecoration: "none" }}>
      {picture}
    </Link>
  );
}

export function ExperiencePage() {
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>("All");
  const highlightedProject = experienceProjects.find((project) => project.featured);
  const highlightedArticle = highlightedProject
    ? getArticleForProject(highlightedProject)
    : undefined;

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return experienceProjects;
    return experienceProjects.filter((project) =>
      project.categories.includes(activeFilter),
    );
  }, [activeFilter]);

  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Open Sans', sans-serif", backgroundColor: "#fafafa" }}
    >
      <section className="py-32 px-6" style={{ backgroundColor: "#fafafa" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1
                style={{
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: "clamp(3rem, 5vw, 5.25rem)",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  color: "#0a0a0a",
                  marginBottom: "1.5rem",
                }}
              >
                Highlighted{" "}
                <span style={{ fontFamily: "'Bungee', cursive", fontWeight: 400 }}>
                  project.
                </span>
              </h1>
              {highlightedProject && (
                <>
                  <h2
                    style={{
                      fontFamily: "'Open Sans', sans-serif",
                      fontSize: "clamp(1.5rem, 2vw, 2rem)",
                      fontWeight: 700,
                      color: "#0a0a0a",
                      letterSpacing: "-0.01em",
                      lineHeight: 1.2,
                      marginBottom: "0.75rem",
                    }}
                  >
                    {highlightedProject.title}
                  </h2>
                  <p
                    style={{
                      fontFamily: "'Open Sans', sans-serif",
                      fontSize: "1rem",
                      lineHeight: 1.75,
                      color: "#555555",
                      maxWidth: "32rem",
                    }}
                  >
                    {highlightedProject.description}
                  </p>
                  {highlightedArticle && highlightedProject.caseStudySlug && (
                    <div style={{ marginTop: "1.5rem" }}>
                      <Link
                        to={`/experience/${highlightedProject.caseStudySlug}`}
                        className="inline-flex items-center gap-2"
                        style={{
                          fontFamily: "'Open Sans', sans-serif",
                          fontSize: "11px",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          fontWeight: 600,
                          color: "#111111",
                          textDecoration: "none",
                          transition: "color 0.15s",
                        }}
                        onMouseEnter={(event) => {
                          event.currentTarget.style.color = "#555555";
                        }}
                        onMouseLeave={(event) => {
                          event.currentTarget.style.color = "#111111";
                        }}
                      >
                        Case study
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  )}
                </>
              )}
            </motion.div>

            {highlightedProject && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <HighlightImage
                  src={highlightedProject.image}
                  alt={`${highlightedProject.title} preview`}
                  to={
                    highlightedArticle && highlightedProject.caseStudySlug
                      ? `/experience/${highlightedProject.caseStudySlug}`
                      : undefined
                  }
                />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="py-32 px-6" style={{ backgroundColor: "#ffffff" }}>
        <div className="max-w-7xl mx-auto">
          <div
            className="flex flex-wrap gap-3"
            role="group"
            aria-label="Filter projects by category"
            style={{ marginBottom: "3rem" }}
          >
            {experienceFilters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  style={{
                    fontFamily: "'Open Sans', sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    padding: "8px 18px",
                    borderRadius: "9999px",
                    border: isActive ? "1px solid #111111" : "1px solid #e5e5e5",
                    backgroundColor: isActive ? "#111111" : "#ffffff",
                    color: isActive ? "#ffffff" : "#666666",
                    cursor: "pointer",
                    transition: "all 0.18s ease",
                  }}
                  onMouseEnter={(event) => {
                    if (!isActive) {
                      event.currentTarget.style.borderColor = "#aaaaaa";
                      event.currentTarget.style.color = "#333333";
                    }
                  }}
                  onMouseLeave={(event) => {
                    if (!isActive) {
                      event.currentTarget.style.borderColor = "#e5e5e5";
                      event.currentTarget.style.color = "#666666";
                    }
                  }}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-8">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "14px",
                border: "1px solid #ebebeb",
                padding: "2rem",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: "0.875rem",
                  color: "#888888",
                }}
              >
                No projects in {activeFilter} yet.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
