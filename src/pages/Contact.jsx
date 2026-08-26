export default function Contact() {
  return (
    <div className="container py-5">
      <h2 className="text-danger fw-bold mb-5 text-center">Contact Us</h2>

      <div className="row g-4 align-items-stretch">
        <div className="col-md-5">
          <div className="card shadow-sm border-0 h-100 p-4 bg-dark text-white">
            <h3 className="fw-bold mb-4 text-danger">Get in Touch</h3>
            <p className="mb-5 text-light opacity-75">
              Ready to build your dream setup or have any questions about our
              services? Feel free to reach out to us!
            </p>

            <div className="mb-4">
              <h5 className="fw-bold mb-2">📧 Email</h5>
              <p className="text-light opacity-75 fs-5">reyad@phoenixpc.com</p>
            </div>

            <div className="mb-4">
              <h5 className="fw-bold mb-2">📞 Phone</h5>
              <p className="text-light opacity-75 fs-5">+49 123 409 8787</p>
            </div>

            <div>
              <h5 className="fw-bold mb-2">📍 Location</h5>
              <p className="text-light opacity-75 fs-5">Hamburg, Germany</p>
            </div>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card shadow-sm border-0 h-100 overflow-hidden">
            <iframe
              title="Hamburg Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d151624.9786407954!2d9.86591603517178!3d53.55865256247986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b161837e1813b9%3A0x4263df27bd63aa0!2sHamburg%2C%20Germany!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ minHeight: "400px", border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
