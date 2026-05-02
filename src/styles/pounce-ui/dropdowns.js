module.exports = {
  ".dropdown": {
    position: "relative",
    display: "inline-block",
  },

  // THE GLASS PANEL
  ".dropdown-content": {
    position: "absolute",
    zIndex: "50",
    marginTop: "0.5rem",
    minWidth: "12rem",
    /* Glassmorphism Core */
    backgroundColor: "rgba(249, 247, 247, 0.8)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)", // Safari support
    borderRadius: "1rem",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    padding: "0.5rem",
    boxShadow: "0 10px 25px rgba(17, 45, 78, 0.15)",

    /* The Blurring Transition State */
    visibility: "hidden",
    opacity: "0",
    filter: "blur(12px)", // Elements inside start blurred
    transform: "translateY(-10px) scale(0.95)",
    pointerEvents: "none",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
  },

  // THE TRIGGER (Restoring the focus logic you found)
  ".dropdown:focus-within .dropdown-content": {
    visibility: "visible",
    opacity: "1",
    filter: "blur(0px)", // Clears the blur on open
    transform: "translateY(0) scale(1)",
    pointerEvents: "auto",
  },

  // HOVER SUPPORT
  ".dropdown-hover:hover .dropdown-content": {
    visibility: "visible",
    opacity: "1",
    filter: "blur(0px)",
    transform: "translateY(0) scale(1)",
    pointerEvents: "auto",
  },

  ".dropdown-item": {
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: "0.6rem 0.8rem",
    fontSize: "0.875rem",
    borderRadius: "0.75rem",
    color: "var(--pounce-dark)",
    transition: "background 0.2s",
  },

  ".dropdown-item:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.4)",
  },
};
