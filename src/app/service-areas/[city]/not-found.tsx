import Link from "next/link";

export default function ServiceAreaNotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center" }}>
        <h1 className="display" style={{ color: "var(--navy)", marginBottom: "12px" }}>
          Service area not found
        </h1>
        <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
          Better Days Home Health serves Virginia Beach, Norfolk, Chesapeake, Portsmouth, Hampton, Newport
          News, Suffolk, and Carrollton.
        </p>
        <Link href="/service-areas" className="btn btn-primary">
          View service areas
        </Link>
      </div>
    </section>
  );
}
