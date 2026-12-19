import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../context/ProgressContext";
import { CourseIcon } from "../components/CourseIcon";
import { Icon } from "../components/Icon";
import { ProgressBar } from "../components/ProgressBar";
import { courseStats, overallStats } from "../lib/courseStats";
import { courses } from "../data/courses";
import "./CoursesPage.css";

const STATUS = {
  "not-started": { label: "Not Started", action: "Start Learning", button: "btn-outline" },
  "in-progress": { label: "In Progress", action: "Continue Learning", button: "btn-primary" },
  complete: { label: "Complete", action: "Review Material", button: "btn-outline" },
};

export function CoursesPage() {
  const { user } = useAuth();
  const { completedCount } = useProgress();
  const location = useLocation();
  const searchRef = useRef(null);
  const [query, setQuery] = useState("");

  const firstName = user?.name?.split(" ")[0];
  const overall = overallStats(courses, completedCount);

  // The header's search button sends people here asking for the search field.
  useEffect(() => {
    if (location.state?.focusSearch) searchRef.current?.focus();
  }, [location]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (course) =>
        course.title.toLowerCase().includes(q) || course.tagline.toLowerCase().includes(q)
    );
  }, [query]);

  const categories = useMemo(() => {
    const groups = new Map();
    for (const course of filteredCourses) {
      const key = course.category ?? "More Skills";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(course);
    }
    return Array.from(groups.entries());
  }, [filteredCourses]);

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Welcome back{firstName ? `, ${firstName}` : ""}</h1>
        <p className="lead">
          Continue your learning journey on Saving Lives and Preventing Further Injury
        </p>
      </div>

      <div className="summary-grid">
        <div className="card card-accent stat-card">
          <Icon name="library_books" className="stat-icon" />
          <p className="small-label">Courses Available</p>
          <p className="stat-value">{courses.length}</p>
          <p className="stat-note">Fundamental modules to master.</p>
        </div>

        <div className="card card-accent card-accent-tertiary stat-card">
          <Icon name="trending_up" className="stat-icon" />
          <p className="small-label">Your Progress</p>
          <p className="stat-value">
            {overall.done}
            <span className="stat-value-total"> / {overall.total} lessons</span>
          </p>
          <p className="stat-note">{overall.pct}% of all lessons completed</p>
        </div>

        <div className="continue-card">
          <Icon name="health_and_safety" filled className="continue-card-bg" />
          {overall.nextCourse ? (
            <>
              <p className="small-label">Continue learning</p>
              <p className="continue-card-title">{overall.nextCourse.title}</p>
              <p className="continue-card-text">{overall.nextCourse.tagline}</p>
              <Link to={`/courses/${overall.nextCourse.slug}`} className="btn btn-pill">
                Resume
                <Icon name="arrow_forward" />
              </Link>
            </>
          ) : (
            <>
              <p className="small-label">All courses complete</p>
              <p className="continue-card-title">You've finished every lesson</p>
              <p className="continue-card-text">Review your results or revisit any course.</p>
              <Link to="/progress" className="btn btn-pill">
                View progress
                <Icon name="arrow_forward" />
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="course-search">
        <Icon name="search" className="course-search-icon" />
        <input
          ref={searchRef}
          type="search"
          className="text-input course-search-input"
          aria-label="Search first aid topics"
          placeholder="Search first aid topics…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <section className="learning-path">
        <h2 className="section-heading">Your Learning Path</h2>

        {categories.length === 0 && (
          <p className="course-empty">No topics match "{query}".</p>
        )}

        {categories.map(([category, group]) => (
          <section className="course-category" key={category}>
            <h3 className="category-heading">{category}</h3>

            <div className="course-grid">
              {group.map((course) => {
                const { pct, status } = courseStats(course, completedCount);
                const { label, action, button } = STATUS[status];

                return (
                  <article
                    key={course.slug}
                    className={`card card-lift course-card${status === "in-progress" ? " card-accent" : ""}`}
                  >
                    <div className="course-card-top">
                      <CourseIcon name={course.icon} started={status !== "not-started"} />
                      <span className={`small-label course-status ${status}`}>
                        {status === "complete" && <Icon name="check_circle" filled />}
                        {label}
                      </span>
                    </div>

                    <h4 className="card-title">{course.title}</h4>
                    <p className="course-card-tagline">{course.tagline}</p>

                    <ProgressBar label="Progress" pct={pct} name={`${course.title} progress`} />

                    <Link
                      to={`/courses/${course.slug}`}
                      className={`btn ${button} btn-block`}
                      aria-label={`${action}: ${course.title}`}
                    >
                      {action}
                      <Icon name="arrow_forward" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </section>
    </div>
  );
}
