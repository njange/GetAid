export function Icon({ name, filled = false, className = "" }) {
  const classes = ["material-symbols-outlined", filled && "fill", className].filter(Boolean).join(" ");
  return (
    <span className={classes} aria-hidden="true">
      {name}
    </span>
  );
}
