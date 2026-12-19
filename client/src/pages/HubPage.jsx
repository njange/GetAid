import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../context/ProgressContext";
import { Icon } from "../components/Icon";
import { courseStats, overallStats } from "../lib/courseStats";
import { courses } from "../data/courses";
import "./HubPage.css";

export function HubPage() {
  const { user } = useAuth();
  const { completedCount } = useProgress();
  const firstName = user?.name?.split(" ")[0];

  const overall = overallStats(courses, completedCount);
  const inProgressCount = courses.filter(
    (course) => courseStats(course, completedCount).status === "in-progress"
  ).length;

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Welcome back{firstName ? `, ${firstName}` : ""}</h1>
        <p className="lead">Here's a quick look at where you left off.</p>
      </div>

      <div className="summary-grid">
        <div className="card card-accent stat-card">
          <Icon name="task_alt" className="stat-icon" />
          <p className="small-label">Lessons completed</p>
          <p className="stat-value">
            {overall.done}
            <span className="stat-value-total"> / {overall.total}</span>
          </p>
          <p className="stat-note">{overall.pct}% of all lessons completed</p>
        </div>

        <div className="card card-accent card-accent-tertiary stat-card">
          <Icon name="pending_actions" className="stat-icon" />
          <p className="small-label">Courses in progress</p>
          <p className="stat-value">{inProgressCount}</p>
          <p className="stat-note">Out of {courses.length} courses</p>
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

      <div className="hub-links">
        <Link to="/" className="card card-lift hub-link">
          <Icon name="school" className="hub-link-icon" />
          <div className="hub-link-body">
            <h2 className="card-title">Browse Learning</h2>
            <p>See every course, grouped by skill.</p>
          </div>
          <Icon name="chevron_right" />
        </Link>
        <Link to="/progress" className="card card-lift hub-link">
          <Icon name="analytics" className="hub-link-icon" />
          <div className="hub-link-body">
            <h2 className="card-title">View Progress</h2>
            <p>Track completion across all courses.</p>
          </div>
          <Icon name="chevron_right" />
        </Link>
      </div>
    </div>
  );
}
