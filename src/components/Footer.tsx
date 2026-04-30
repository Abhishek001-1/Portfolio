export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-main py-8 flex justify-between items-center flex-wrap gap-4">
        <p className="font-mono text-[11px] text-text3 tracking-[0.08em]">
          (c) {new Date().getFullYear()} Abhishek Wani / Built with care and a lot of coffee
        </p>
        <p className="font-mono text-[11px] text-text3 tracking-[0.08em]">
          IIIT Allahabad / Infosys / Bengaluru
        </p>
      </div>
    </footer>
  );
}
