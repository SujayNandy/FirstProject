function Footer() {
  return (
    <footer style={{ background: "#222", color: "white", padding: "20px", textAlign: "center" }}>
      <p>© {new Date().getFullYear()} MyWebsite. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
