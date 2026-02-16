export default function Home() {
return (
<main
style={{
minHeight: "100vh",
display: "grid",
placeItems: "center",
background: "#0b0f14",
color: "#e5e7eb",
padding: "32px",
}}
>
<div style={{ textAlign: "center", maxWidth: 720 }}>
<h1
style={{
margin: 0,
fontSize: "56px",
fontWeight: 800,
letterSpacing: "-0.02em",
color: "#f59e0b",
}}
>
RosterSync
</h1>

<p style={{ marginTop: 14, marginBottom: 28, opacity: 0.9 }}>
Smart Roster Management for Modern Teams
</p>

<a
href="/login"
style={{
display: "inline-block",
padding: "12px 22px",
borderRadius: 10,
background: "#f59e0b",
color: "#111827",
fontWeight: 700,
textDecoration: "none",
boxShadow: "0 10px 25px rgba(245,158,11,0.25)",
}}
>
Login
</a>
</div>
</main>
);
}



