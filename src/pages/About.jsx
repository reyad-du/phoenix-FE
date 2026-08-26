import riyadImage from "../riyad.jpg";

export default function About() {
  return (
    <div className="container py-5">
      <h2 className="text-danger fw-bold mb-5 text-center">About Phoenix PC</h2>

      <div className="row align-items-center gy-5">
        <div className="col-md-7">
          <h4 className="fw-bold mb-3">Our Vision & Mission</h4>
          <p
            className="text-muted"
            style={{ lineHeight: "1.8", fontSize: "1.1rem" }}
          >
            At <strong>Phoenix PC</strong>, we don't just assemble computers; we
            craft high-performance machines tailored to your exact needs.
            Whether you are a hardcore gamer aiming for maximum FPS, a content
            creator rendering 4K videos, or a professional needing a reliable
            workstation, we ensure every component is optimized for power and
            longevity.
          </p>
          <p
            className="text-muted"
            style={{ lineHeight: "1.8", fontSize: "1.1rem" }}
          >
            Founded with a deep passion for hardware and technology, our
            ultimate goal is to provide top-tier components, seamless cable
            management, and rigorous stress-testing. We believe in quality,
            transparency, and delivering an unrivaled computing experience that
            pushes the limits of performance.
          </p>
        </div>

        <div className="col-md-5 text-center">
          <div
            className="bg-light rounded-circle mx-auto d-flex align-items-center justify-content-center shadow-sm overflow-hidden"
            style={{
              width: "250px",
              height: "250px",
              border: "5px solid #dc3545",
            }}
          >
            <img
              src={riyadImage}
              alt="Riyadh"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <h4 className="fw-bold mt-4 mb-1">Riyad</h4>
          <p className="text-danger fw-bold fs-5">
            Founder & Lead System Builder
          </p>
        </div>
      </div>
    </div>
  );
}
