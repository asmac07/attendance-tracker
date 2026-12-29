const StudentSearch = ({ value, onChange, noResults }) => (
  <div>
    <label
      htmlFor="student-search"
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      Search students
    </label>
    <input
      id="student-search"
      type="search"
      autoComplete="off"
      placeholder="Name or roll number"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand focus:ring-2 focus:ring-blue-200 sm:max-w-sm"
    />

    {noResults && (
      <p role="status" className="mt-4 text-slate-600">
        No students found. Try another name, roll number or class.
      </p>
    )}
  </div>
);

export default StudentSearch;