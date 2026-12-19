import { Icon } from "./Icon";
import "./CourseIcon.css";

const SYMBOLS = {
  cpr: "monitor_heart",
  choking: "maps_ugc",
  burns: "local_fire_department",
  wounds: "healing",
  drowning: "pool",
  fractures: "personal_injury",
};

export function CourseIcon({ name, started = false, className = "" }) {
  const classes = ["course-icon", started && "started", className].filter(Boolean).join(" ");
  return (
    <span className={classes}>
      <Icon name={SYMBOLS[name]} />
    </span>
  );
}
