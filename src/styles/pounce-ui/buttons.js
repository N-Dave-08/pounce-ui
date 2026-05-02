module.exports = {
  ".btn": {
    display: "inline-flex",
    flexShrink: "0",
    cursor: "pointer",
    userSelect: "none",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    borderRadius: "9999px",
    fontWeight: "600",
    height: "3rem",
    padding: "0 1.25rem",
    fontSize: "0.875rem",
    transition: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
    backgroundColor: "var(--pounce-surface)",
    color: "var(--pounce-dark)",
    "& svg": { width: "1.25rem", height: "1.25rem", flexShrink: "0" },
    "&:active": { transform: "scale(0.96)" },
    "&:disabled": { opacity: "0.5", cursor: "not-allowed" },
  },

  // --- Core Color Variants ---
  ".btn-primary": { backgroundColor: "var(--pounce-primary)", color: "white" },
  ".btn-secondary": {
    backgroundColor: "var(--pounce-secondary)",
    color: "white",
  },
  ".btn-accent": { backgroundColor: "var(--pounce-accent)", color: "white" },

  // --- Semantic Variants ---
  ".btn-info": { backgroundColor: "var(--pounce-info)", color: "white" },
  ".btn-success": { backgroundColor: "var(--pounce-success)", color: "white" },
  ".btn-warning": {
    backgroundColor: "var(--pounce-warning)",
    color: "var(--pounce-dark)",
  },
  ".btn-danger": { backgroundColor: "var(--pounce-danger)", color: "white" },

  // --- Hover States (Flattened for Tailwind Build) ---
  ".btn-primary:hover": { filter: "brightness(1.1)" },
  ".btn-secondary:hover": { filter: "brightness(1.1)" },
  ".btn-accent:hover": { filter: "brightness(1.1)" },
  ".btn-info:hover": { filter: "brightness(1.1)" },
  ".btn-success:hover": { filter: "brightness(1.1)" },
  ".btn-warning:hover": { filter: "brightness(0.95)" },
  ".btn-danger:hover": { filter: "brightness(1.1)" },

  // --- Sizes & Icons ---
  ".btn-icon": {
    padding: "0",
    width: "3rem",
  },
  ".btn-icon.btn-lg": { width: "4rem" },
  ".btn-icon.btn-sm": { width: "2.25rem" },
  ".btn-icon.btn-xs": { width: "1.5rem" },

  ".btn-lg": { height: "4rem", padding: "0 1.5rem", fontSize: "1.125rem" },
  ".btn-sm": { height: "2.25rem", padding: "0 0.85rem", fontSize: "0.75rem" },
  ".btn-xs": { height: "1.5rem", padding: "0 0.5rem", fontSize: "0.6rem" },
};
