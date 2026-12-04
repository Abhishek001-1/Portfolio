export default function Footer() {
  return (
    <footer className="rule">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 lg:px-10">
        <span className="micro">© {new Date().getFullYear()} Abhishek Wani</span>
        <span className="micro">IIIT Allahabad · Infosys · Bengaluru</span>
      </div>
    </footer>
  );
}
