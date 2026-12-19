import { Link } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { CourseIcon } from "../components/CourseIcon";
import { ProgressBar } from "../components/ProgressBar";
import { courseStats, overallStats } from "../lib/courseStats";
import { courses } from "../data/courses";
import "./ProgressPage.css";

export function ProgressPage() {
  const { completedCount } = useProgress();
  const overall = overallStats(courses, completedCount);

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Your Progress</h1>
        <p className="lead">Track how far you've come across every course.</p>
      </div>

      <section className="card card-accent overall-card">
        <h2 className="small-label">Overall Completion</h2>
        <p className="overall-pct">{overall.pct}%</p>
        <ProgressBar
          label={`${overall.done} of ${overall.total} lessons completed`}
          pct={overall.pct}
          name="Overall completion"
        />
      </section>

      <section className="card">
        <h2 className="card-title">By Course</h2>
        <ul className="progress-list">
          {courses.map((course) => {
            const { total, done, pct, status } = courseStats(course, completedCount);
            return (
              <li key={course.slug} className="progress-row">
                <CourseIcon name={course.icon} started={status !== "not-started"} />
                <div className="progress-row-body">
                  <Link to={`/courses/${course.slug}`} className="progress-row-link">
                    {course.title}
                  </Link>
                  <ProgressBar
                    label={`${done} of ${total} lessons`}
                    pct={pct}
                    name={`${course.title} progress`}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
