const plugin = require("tailwindcss/plugin");

module.exports = plugin(function ({ addComponents }) {
  addComponents({
    // --- 1. THE BUTTON BASE ---
    ".btn": {
      display: "inline-flex",
      flexShrink: "0",
      cursor: "pointer",
      userSelect: "none",
      alignItems: "center",
      justifyContent: "center",
      borderColor: "transparent",
      textAlign: "center",
      transition: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
      borderRadius: "9999px", // Your preferred pill shape
      fontFamily: 'ui-rounded, "SF Pro Rounded", -apple-system, system-ui, sans-serif',
      letterSpacing: "-0.01em",
      fontWeight: "600",
      height: "3rem",
      paddingLeft: "1rem",
      paddingRight: "1rem",
      fontSize: "0.875rem",
      lineHeight: "1.25rem",
      "--btn-bg": "var(--color-slate-200)",
      backgroundColor: "var(--btn-bg)",
      color: "var(--color-slate-900)",

      "&:disabled": {
        opacity: "0.5",
        cursor: "not-allowed",
        pointerEvents: "none",
        boxShadow: "none",
      },
      "&:active": {
        transform: "scale(0.95)",
      },
      "&:focus-visible": {
        outline: "4px solid var(--color-slate-300)",
        outlineOffset: "0px",
      },
    },

    // --- 2. DROPDOWN CORE (Checkbox Hack) ---
    ".dropdown": {
      position: "relative",
      display: "inline-block",
    },

    // Hidden input to track toggle state
    ".dropdown-state": {
      display: "none",
    },

    // The Trigger Label
    ".dropdown-label": {
      cursor: "pointer",
    },

    ".dropdown-content": {
      position: "absolute",
      zIndex: "50",
      marginTop: "0.5rem",
      minWidth: "12rem",

      // Glassmorphism effect
      backgroundColor: "rgba(255, 255, 255, 0.8)",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",

      borderRadius: "var(--radius-lg)",
      border: "1px solid var(--color-slate-200)",
      padding: "0.5rem",
      boxShadow: "var(--shadow-lg)",

      // Transition Logic
      transition: "opacity 0.3s, transform 0.3s, filter 0.3s, visibility 0.3s",
      transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",

      // Closed State
      visibility: "hidden",
      opacity: "0",
      transform: "translateY(-10px)",
      filter: "blur(12px)",
      pointerEvents: "none",
    },

    // Open State Logic
    ".dropdown-state:checked ~ .dropdown-content": {
      visibility: "visible",
      opacity: "1",
      transform: "translateY(0)",
      filter: "blur(0px)",
      pointerEvents: "auto",
    },

    ".dropdown-item": {
      display: "flex",
      alignItems: "center",
      width: "100%",
      padding: "0.5rem 0.75rem",
      fontSize: "0.875rem",
      borderRadius: "var(--radius-md)",
      color: "var(--color-slate-700)",
      transition: "background-color 0.1s",
      cursor: "pointer",
      "&:hover": {
        backgroundColor: "var(--color-slate-100)",
        color: "var(--color-slate-900)",
      },
    },

    // --- 3. MODIFIERS & SIZES ---
    ".btn-primary": {
      "--btn-bg": "var(--color-blue-600)",
      color: "var(--color-white)",
    },

    ".btn-outline": {
      backgroundColor: "transparent",
      color: "var(--color-blue-600)",
      border: "1px solid var(--color-blue-600)",
      "&:hover": {
        backgroundColor: "var(--color-blue-600)",
        color: "var(--color-white)",
      },
    },

    // Re-integrated Sizes
    ".btn-lg": {
      height: "4rem",
      paddingLeft: "1.5rem",
      paddingRight: "1.5rem",
      fontSize: "1.125rem",
    },
    ".btn-sm": {
      height: "2rem",
      paddingLeft: "0.75rem",
      paddingRight: "0.75rem",
      fontSize: "0.75rem",
    },
    ".btn-xs": {
      height: "1.5rem",
      paddingLeft: "0.5rem",
      paddingRight: "0.5rem",
      fontSize: "0.6rem",
    },
  });
});