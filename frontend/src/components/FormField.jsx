const FormField = ({ id, label, hint, error, action, ...inputProps }) => {
  const note = error || hint;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          name={id}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? `${id}-note` : undefined}
          className={`h-12 w-full rounded-lg border bg-white pl-4 text-slate-900 outline-none focus:ring-2 ${
            action ? "pr-20" : "pr-4"
          } ${
            error
              ? "border-red-600 focus:ring-red-200"
              : "border-slate-300 focus:border-brand focus:ring-blue-200"
          }`}
          {...inputProps}
        />
        {action}
      </div>

      {note && (
        <p
          id={`${id}-note`}
          className={`mt-1.5 text-sm ${error ? "text-red-700" : "text-slate-500"}`}
        >
          {note}
        </p>
      )}
    </div>
  );
};

export default FormField;