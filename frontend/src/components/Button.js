import theme from "../theme";

function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "12px 25px",
        borderRadius: "10px",
        border: "none",
        background: theme.colors.primary,
        color: theme.colors.text,
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.3s",
        boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
      }}
      onMouseEnter={(e) => {
        e.target.style.background = theme.colors.secondary;
        e.target.style.transform = "scale(1.05)";
      }}
      onMouseLeave={(e) => {
        e.target.style.background = theme.colors.primary;
        e.target.style.transform = "scale(1)";
      }}
    >
      {text}
    </button>
  );
}

export default Button;