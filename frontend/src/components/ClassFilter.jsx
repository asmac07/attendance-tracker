const ClassFilter = ({ classes, selectedClass, onSelect }) => {
  if (classes.length < 2) return null;

  const total = classes.reduce((sum, item) => sum + item.count, 0);
  const options = [
    { value: "", label: "All classes", count: total },
    ...classes.map(({ name, count }) => ({ value: name, label: name, count })),
  ];

  return (
    <div role="group" aria-label="Choose a class" className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option.value === selectedClass;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(option.value)}
            className={`h-11 cursor-pointer rounded-lg border px-4 font-medium ${
              isActive
                ? "border-navy bg-navy text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {option.label} ({option.count})
          </button>
        );
      })}
    </div>
  );
};

export default ClassFilter;