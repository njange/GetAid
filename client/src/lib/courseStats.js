export function courseStats(course, completedCount) {
  const total = course.lessons.length;
  const done = Math.min(completedCount(course.slug), total);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const status = done === 0 ? "not-started" : done >= total ? "complete" : "in-progress";
  return { total, done, pct, status };
}

export function overallStats(courses, completedCount) {
  let total = 0;
  let done = 0;
  let nextCourse = null;
  for (const course of courses) {
    const stats = courseStats(course, completedCount);
    total += stats.total;
    done += stats.done;
    if (!nextCourse && stats.status !== "complete") nextCourse = course;
  }
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return { total, done, pct, nextCourse };
}
