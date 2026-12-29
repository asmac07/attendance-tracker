import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ClassFilter from "../components/ClassFilter.jsx";
import StudentSearch from "../components/StudentSearch.jsx";
import useClassFilter from "../hooks/useClassFilter.js";
import api, { getErrorMessage } from "../services/api.js";

const ReportPage = () => {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const {
    classes,
    selectedClass,
    setSelectedClass,
    search,
    setSearch,
    visibleStudents,
  } = useClassFilter(summary);

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const res = await api.get("/attendance/summary");
        setSummary(res.data.data);
        setError("");
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadSummary();
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1>Attendance report</h1>
        <p className="mt-2 text-slate-600">
          Only days with saved attendance are counted.
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-700">
          {error}
        </p>
      )}

      {loading && <p className="text-slate-600">Loading report...</p>}

      {!loading && !error && summary.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
          <p className="text-lg font-semibold">No students yet</p>
          <p className="mt-1 text-slate-600">
            Go to{" "}
            <Link to="/students" className="font-semibold text-brand hover:underline">
              Students
            </Link>{" "}
            and add one first.
          </p>
        </div>
      )}

      <ClassFilter
        classes={classes}
        selectedClass={selectedClass}
        onSelect={setSelectedClass}
      />

      {summary.length > 0 && (
        <StudentSearch
          value={search}
          onChange={setSearch}
          noResults={visibleStudents.length === 0}
        />
      )}

      {visibleStudents.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left">
            <thead className="border-b border-slate-200 bg-slate-50 text-sm text-slate-600">
              <tr>
                <th scope="col" className="px-3 py-3.5 font-semibold sm:px-5">Class</th>
                <th scope="col" className="px-3 py-3.5 font-semibold sm:px-5">Roll</th>
                <th scope="col" className="px-3 py-3.5 font-semibold sm:px-5">Name</th>
                <th scope="col" className="px-3 py-3.5 font-semibold sm:px-5">Attendance</th>
                <th scope="col" className="px-3 py-3.5 text-right font-semibold sm:px-5">Present days</th>
                <th scope="col" className="px-3 py-3.5 text-right font-semibold sm:px-5">Marked days</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleStudents.map((student) => (
                <tr key={student.studentId}>
                  <td className="px-3 py-4 sm:px-5">{student.className}</td>
                  <td className="px-3 py-4 sm:px-5">{student.rollNo}</td>
                  <td className="px-3 py-4 font-medium sm:px-5">{student.name}</td>
                  <td className="px-3 py-4 whitespace-nowrap sm:px-5">
                    {student.percentage === null ? (
                      <span className="text-slate-500">No records</span>
                    ) : (
                      <div className="flex items-center gap-3">
                        <div
                          aria-hidden="true"
                          className="hidden h-2 w-32 overflow-hidden rounded-full bg-slate-200 sm:block"
                        >
                          <div
                            className="h-full rounded-full bg-brand"
                            style={{ width: `${student.percentage}%` }}
                          />
                        </div>
                        <span className="font-semibold tabular-nums">
                          {student.percentage}%
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-3 py-4 text-right tabular-nums sm:px-5">{student.presentDays}</td>
                  <td className="px-3 py-4 text-right tabular-nums sm:px-5">{student.totalDays}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ReportPage;