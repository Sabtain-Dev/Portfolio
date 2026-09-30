//src/components/SectionLabel.jsx

function SectionLabel({ children }) {
  return (
    <div className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-px w-8 bg-[#00d9ff]/70"
      />

      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#00d9ff]/75">
        {children}
      </span>
    </div>
  );
}

export default SectionLabel;