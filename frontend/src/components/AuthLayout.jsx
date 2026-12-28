const sampleRows = [
  { name: "Anu", present: true },
  { name: "Basil", present: true },
  { name: "Devika", present: false },
  { name: "Fathima", present: true },
];

const AuthLayout = ({ children }) => (
  <main className="grid min-h-screen bg-white lg:grid-cols-2">
    <section className="hidden flex-col justify-center bg-navy p-16 text-white lg:flex">
      <div className="mx-auto w-full max-w-md">
        <h2 className="text-4xl leading-tight font-bold text-balance tracking-tight">
          Take attendance in a few clicks
        </h2>
        <p className="mt-4 text-lg text-balance text-blue-100">
          Manage students, mark each day and see every percentage.
        </p>

        <div
          aria-hidden="true"
          className="mt-10 rounded-2xl bg-white p-6 text-slate-900 shadow-xl"
        >
          <p className="font-semibold">Class 10A</p>
          <ul className="mt-3 divide-y divide-slate-200">
            {sampleRows.map((row) => (
              <li
                key={row.name}
                className="flex items-center justify-between py-3"
              >
                {row.name}
                <span
                  className={`w-24 rounded-md py-1.5 text-center text-sm font-semibold text-white ${
                    row.present ? "bg-present" : "bg-absent"
                  }`}
                >
                  {row.present ? "Present" : "Absent"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">{children}</div>
    </section>
  </main>
);

export default AuthLayout;