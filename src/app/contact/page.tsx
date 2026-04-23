export default function ContactPage() {
  return (
    <div className="container">
      <h1>Contact Us</h1>
      <p>
        Please fill out the form below to get in touch with us. We’d love to
        hear from you!
      </p>

      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginTop: "15px",
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="email"
          placeholder="Your Email"
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            background: "#004080",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Send Message
        </button>
      </form>

      <div style={{ marginTop: "20px" }}>
        <h2>Guidelines</h2>
        <ul>
          <li>Make sure your email address is valid.</li>
          <li>Keep your message clear and short.</li>
          <li>We will try to respond within 2–3 working days.</li>
        </ul>
      </div>
    </div>
  );
}