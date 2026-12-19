import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { Icon } from "../components/Icon";
import { getLesson } from "../data/courses";
import "./LessonPage.css";

function LessonBlock({ block }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "steps":
      return (
        <ol className="lesson-steps">
          {block.items.map((item, i) => (
            <li key={i}>
              <span className="lesson-step-number" aria-hidden="true">
                {i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case "warning":
      return (
        <div className="callout callout-warning">
          <Icon name="warning" />
          <p>
            <strong>Warning:</strong> {block.text}
          </p>
        </div>
      );
    case "tip":
      return (
        <div className="callout callout-tip">
          <Icon name="info" />
          <p>
            <strong>Tip:</strong> {block.text}
          </p>
        </div>
      );
    default:
      return null;
  }
}

export function LessonPage() {
  const { courseSlug, lessonSlug } = useParams();
  const { course, lesson, index } = getLesson(courseSlug, lessonSlug);
  const { isLessonComplete, completeLesson } = useProgress();
  const [marking, setMarking] = useState(false);

  // Previous and Next sit at the end of the lesson, so start each lesson at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lessonSlug]);

  if (!course || !lesson) {
    return <Navigate to="/" replace />;
  }

  const total = course.lessons.length;
  const prevLesson = course.lessons[index - 1];
  const nextLesson = course.lessons[index + 1];
  const completed = isLessonComplete(courseSlug, lessonSlug);
  const position = `Lesson ${index + 1} of ${total}`;

  async function handleMarkComplete() {
    if (marking) return;
    setMarking(true);
    try {
      await completeLesson(courseSlug, lessonSlug);
    } finally {
      setMarking(false);
    }
  }

  return (
    <div className="page">
      <Link to={`/courses/${course.slug}`} className="back-link">
        <Icon name="arrow_back" />
        Back to {course.title}
      </Link>

      <div className="lesson-layout">
        <nav className="lesson-nav" aria-label={`${course.title} lessons`}>
          <p className="small-label lesson-nav-title">{course.title}</p>
          <ol className="lesson-nav-list">
            {course.lessons.map((l, i) => {
              const active = l.slug === lessonSlug;
              const done = isLessonComplete(course.slug, l.slug);
              return (
                <li key={l.slug}>
                  <Link
                    to={`/courses/${course.slug}/lessons/${l.slug}`}
                    className={`lesson-nav-item${active ? " active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className="lesson-nav-number" aria-hidden="true">
                      {done ? <Icon name="check" /> : i + 1}
                    </span>
                    <span>
                      {l.title}
                      {done && <span className="visually-hidden"> (completed)</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <article className="card card-accent lesson-card" key={lesson.slug}>
          <div className="lesson-header">
            <div className="lesson-position">
              <p className="small-label">{position}</p>
              <div
                className="progress-track"
                role="progressbar"
                aria-label="Position in course"
                aria-valuemin={1}
                aria-valuemax={total}
                aria-valuenow={index + 1}
                aria-valuetext={position}
              >
                <div className="progress-fill" style={{ width: `${((index + 1) / total) * 100}%` }} />
              </div>
            </div>
            <h1 className="page-title">{lesson.title}</h1>
            <p className="lesson-meta">
              <Icon name="schedule" />
              {lesson.minutes} min read
            </p>
          </div>

          <div className="lesson-body">
            {lesson.body.map((block, i) => (
              <LessonBlock key={i} block={block} />
            ))}
          </div>

          <div className="lesson-actions">
            <button
              type="button"
              className={`btn lesson-complete-button ${completed ? "btn-outline" : "btn-primary"}`}
              onClick={handleMarkComplete}
              disabled={marking}
            >
              {completed ? (
                <>
                  <Icon name="check_circle" filled className="lesson-done-icon" />
                  Lesson complete
                </>
              ) : marking ? (
                "Marking complete…"
              ) : (
                "Mark as complete"
              )}
            </button>

            <nav className="lesson-pager" aria-label="Lesson navigation">
              {prevLesson && (
                <Link
                  to={`/courses/${course.slug}/lessons/${prevLesson.slug}`}
                  className="btn btn-outline lesson-pager-link"
                >
                  <Icon name="arrow_back" />
                  <span className="lesson-pager-text">
                    <span className="small-label">Previous</span>
                    <span>{prevLesson.title}</span>
                  </span>
                </Link>
              )}
              {/* Next only turns solid red once "Mark as complete" has stepped down to an outline. */}
              <Link
                to={nextLesson ? `/courses/${course.slug}/lessons/${nextLesson.slug}` : "/"}
                className={`btn ${completed ? "btn-primary" : "btn-outline"} lesson-pager-link next`}
              >
                {nextLesson ? (
                  <span className="lesson-pager-text">
                    <span className="small-label">Next</span>
                    <span>{nextLesson.title}</span>
                  </span>
                ) : (
                  "Back to all courses"
                )}
                <Icon name="arrow_forward" />
              </Link>
            </nav>
          </div>
        </article>
      </div>
    </div>
  );
}
