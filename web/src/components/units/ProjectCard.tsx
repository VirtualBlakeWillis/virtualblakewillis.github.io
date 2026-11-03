import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import type { ExperienceProject } from "../../data/articles";
import { ImageWithFallback } from "../../figma/ImageWithFallback";

type ProjectCardProps = {
  project: ExperienceProject;
  index?: number;
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "14px",
        backgroundColor: "#ffffff",
        border: "1px solid #ebebeb",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05), 0 1px 4px rgba(0,0,0,0.04)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ position: "relative", height: "260px", overflow: "hidden", flexShrink: 0 }}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
          style={{ height: "100%" }}
        >
          <ImageWithFallback
            src={project.image}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="p-6" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <h3
          style={{
            fontFamily: "'Open Sans', sans-serif",
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "#0a0a0a",
            marginBottom: "0.5rem",
            letterSpacing: "-0.01em",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontFamily: "'Open Sans', sans-serif",
            fontSize: "0.875rem",
            color: "#666666",
            lineHeight: 1.65,
          }}
        >
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2" style={{ marginTop: "1.25rem" }}>
          {project.categories.map((category) => (
            <span
              key={category}
              style={{
                fontFamily: "'Open Sans', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontWeight: 600,
                padding: "4px 12px",
                backgroundColor: "#f0f0f0",
                color: "#555555",
                borderRadius: "9999px",
              }}
            >
              {category}
            </span>
          ))}
        </div>

        {project.caseStudySlug && (
          <div style={{ marginTop: "1.25rem", borderTop: "1px solid #e5e5e5", paddingTop: "1rem" }}>
            <Link
              to={`/experience/${project.caseStudySlug}`}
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
      </div>
    </motion.div>
  );
}
