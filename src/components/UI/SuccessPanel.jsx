function SuccessPanel({ title, children }) {
  return (
    <div
      role="status"
      className="space-y-4 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5 sm:p-6"
    >
      <h3 className="font-bold text-emerald-400">{title}</h3>
      {children}
    </div>
  );
}

export default SuccessPanel;
