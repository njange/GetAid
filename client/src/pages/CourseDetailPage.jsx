import { Link, Navigate, useParams } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { CourseIcon } from "../components/CourseIcon";
import { Icon } from "../components/Icon";
import { courseStats } from "../lib/courseStats";
import { getCourse } from "../data/courses";
import "./CourseDetailPage.css";

const CTA_LABELS = {
  "not-started": "Start Learning",
  "in-progress": "Continue Learning",
  complete: "Review Course",
};

export function CourseDetailPage() {
  const { courseSlug } = useParams();
  const course = getCourse(courseSlug);
  const { isLessonComplete, completedCount } = useProgress();

  if (!course) {
    return <Navigate to="/" replace />;
  }

  const { total, status } = courseStats(course, completedCount);
  const nextLesson =
    course.lessons.find((lesson) => !isLessonComplete(course.slug, lesson.slug)) ??
    course.lessons[total - 1];

  return (
    <div className="page course-detail">
      <Link to="/" className="back-link">
        <Icon name="arrow_back" />
        Back to Learning
      </Link>

      <div className="course-banner">
        <CourseIcon
          name={course.icon}
          started={status !== "not-started"}
          className="course-banner-icon"
        />
      </div>

      <div className="page-header">
        <p className="small-label course-detail-category">{course.category ?? "Course"}</p>
        <h1 className="page-title">{course.title}</h1>
        <p className="lead">{course.tagline}</p>
      </div>

      {course.objectives && (
        <section className="course-detail-section">
          <h2 className="section-heading">Learning Objectives</h2>
          <div className="objective-grid">
            {course.objectives.map((objective) => (
              <div className="card card-accent objective-card" key={objective.title}>
                <Icon name={objective.icon} className="objective-icon" />
                <h3 className="card-title">{objective.title}</h3>
                <p>{objective.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="course-detail-section">
        <h2 className="section-heading">What's Covered</h2>
        <ol className="module-list">
          {course.lessons.map((lesson, index) => {
            const complete = isLessonComplete(course.slug, lesson.slug);
            return (
              <li key={lesson.slug}>
                <Link
                  to={`/courses/${course.slug}/lessons/${lesson.slug}`}
                  className="module-row"
                >
                  <span className={`module-number${complete ? " complete" : ""}`} aria-hidden="true">
                    {complete ? <Icon name="check" /> : index + 1}
                  </span>
                  <span className="module-body">
                    <span className="module-title">
                      {lesson.title}
                      {complete && <span className="visually-hidden"> (completed)</span>}
                    </span>
                    <span className="module-meta">{lesson.minutes} min lesson</span>
                  </span>
                  <Icon name="chevron_right" className="module-chevron" />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="course-cta-bar">
        <Link
          to={`/courses/${course.slug}/lessons/${nextLesson.slug}`}
          className="btn btn-primary btn-pill btn-block"
        >
          {CTA_LABELS[status]}
          <Icon name="arrow_forward" />
        </Link>
      </div>
    </div>
  );
}
