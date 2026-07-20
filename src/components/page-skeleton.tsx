export function PageSkeleton({ variant }: { variant?: "grid" | "split" | "detail" | "home" }) {
  return (
    <>
      <div className="breadcrumb-wrap">
        <div className="shell breadcrumb">
          <div className="skel skel-block" style={{ width: 80 }} />
        </div>
      </div>
      <section className="page-hero">
        <div className="shell" style={{ display: "grid", gap: "0.8rem" }}>
          <div className="skel skel-block" style={{ width: 120 }} />
          <div className="skel skel-title" />
          <div className="skel skel-block" style={{ width: "70%", height: "0.85em" }} />
        </div>
      </section>
      <section className="section">
        <div className="shell" style={{ display: "grid", gap: "1.4rem" }}>
          {variant === "split" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "clamp(2rem,6vw,5rem)", alignItems: "start" }}>
              <div style={{ display: "grid", gap: "1rem" }}>
                <div className="skel skel-block" style={{ height: "0.9em" }} />
                <div className="skel skel-block" style={{ width: "85%" }} />
                <div className="skel skel-block" style={{ width: "75%" }} />
                <div className="skel skel-block" style={{ width: "90%" }} />
              </div>
              <div className="skel skel-card" style={{ height: 380 }} />
            </div>
          ) : variant === "detail" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "clamp(2rem,6vw,5rem)", alignItems: "start" }}>
              <div style={{ display: "grid", gap: "1rem" }}>
                {[100, 85, 92, 78, 65, 88].map((w, i) => (
                  <div className="skel skel-block" key={i} style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="skel skel-card" style={{ height: 320 }} />
            </div>
          ) : variant === "home" ? null : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.4rem" }}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <div className="skel skel-card" key={i} />
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "1.4rem" }}>
                {Array.from({ length: 2 }).map((_, i) => (
                  <div className="skel skel-card" style={{ height: 200 }} key={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export function HomeSkeleton() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy" style={{ display: "grid", gap: "1rem" }}>
            <div className="skel skel-block" style={{ width: 140 }} />
            <div className="skel skel-title" style={{ width: "90%" }} />
            <div className="skel skel-block" style={{ width: "75%", height: "0.85em" }} />
            <div className="skel skel-h" style={{ width: 220 }} />
          </div>
          <div className="skel skel-hero" />
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="skel skel-strip" />
        </div>
      </section>
      <section className="section section-muted">
        <div className="shell" style={{ display: "grid", gap: "1.4rem" }}>
          <div className="skel skel-block" style={{ width: 120 }} />
          <div className="skel skel-title" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.4rem" }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div className="skel skel-card" key={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
