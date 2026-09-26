//src/components/SectionLabel.jsx

function SectionLabel({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-px w-8 bg-[#00d9ff]" />

      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00d9ff]">
        {children}
      </span>
    </div>
  );
}

export default SectionLabel;