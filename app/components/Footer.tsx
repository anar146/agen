export default function Footer() {
  return (
    <footer style={{
      textAlign: "center", padding: "28px 24px",
      borderTop: "1px solid var(--border)",
      color: "var(--muted)", fontSize: "0.78rem",
    }}>
      Built with <span style={{ color: "var(--teal)" }}>AgenQ SDK</span> · Next.js 15 · TypeScript
      &nbsp;·&nbsp; Demo by your developer
    </footer>
  );
}
