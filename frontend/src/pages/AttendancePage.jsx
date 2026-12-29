import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ClassFilter from "../components/ClassFilter.jsx";
import StudentSearch from "../components/StudentSearch.jsx";
import useClassFilter from "../hooks/useClassFilter.js";
import api, { getErrorMessage } from "../services/api.js";

const getToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(
    new Date()
  );

const options = [
  { value: "present", label: "Present", activeClass: "border-present bg-present text-white" },
  { value: "absent", label: "Absent", activeClass: "border-absent bg-absent text-white" },
];

const AttendancePage = () => {
  const today = getToday();
  const [date, setDate] = useState(today);
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const {
    classes,
    selectedClass,
    setSelectedClass,
    search,
    setSearch,
    classStudents,
    visibleStudents,
  } = useClassFilter(students);

  useEffect(() => {
    let isCurrent = true;

    const loadAttendance = async () => {
      try {
        const [studentsRes, attendanceRes] = await Promise.all([
          api.get("/students"),
          api.get("/attendance", { params: { date } }),
        ]);

        if (!isCurrent) return;

        const savedMarks = {};
        attendanceRes.data.data.records.forEach((record) => {
          savedMarks[record.studentId] = record.status;
        });

        setStudents(studentsRes.data.data);
        setMarks(savedMarks);
      } catch (err) {
        if (isCurrent) setError(getErrorMessage(err));
      } finally {
        if (isCurrent) setLoading(false);
      }
    };

    loadAttendance();

    return () => {
      isCurrent = false;
    };
  }, [date]);

  const handleDateChange = (event) => {
    const newDate = event.target.value;

    if (!newDate || newDate > today || newDate === date) return;

    if (
      hasChanges &&
      !window.confirm("You have unsaved changes. Open another date anyway?")
    ) {
      return;
    }

    setStudents([]);
    setMarks({});
    setHasChanges(false);
    setError("");
    setNotice("");
    setLoading(true);
    setDate(newDate);
  };

  const handleMark = (studentId, status) => {
    setMarks({ ...marks, [studentId]: status });
    setHasChanges(true);
    setNotice("");
  };

  const handleSave = async () => {
    setError("");
    setNotice("");
    setSaving(true);

    const records = Object.entries(marks).map(([studentId, status]) => ({
      studentId,
      status,
    }));

    try {
      const res = await api.put("/attendance", { date, records });
      setNotice(res.data.message);
      setHasChanges(false);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const statuses = classStudents
    .map((student) => marks[student.studentId])
    .filter(Boolean);
  const presentCount = statuses.filter((status) => status === "present").length;
  const absentCount = statuses.length - presentCount;
  const unmarkedCount = classStudents.length - statuses.length;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1>Mark attendance</h1>
        <div>
          <label
            htmlFor="date"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Date
          </label>
          <input
            id="date"
            type="date"
            max={today}
            value={date}
            onChange={handleDateChange}
            disabled={saving}
            className="h-11 rounded-lg border border-slate-300 bg-white px-4 outline-none focus:border-brand focus:ring-2 focus:ring-blue-200"
          />
        </div>
      </div>

      {notice && (
        <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-green-800">
          {notice}
        </p>
      )}

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-700">
          {error}
        </p>
      )}

      {loading && <p className="text-slate-600">Loading attendance...</p>}

      {!loading && !error && students.length === 0 && (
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

      {students.length > 0 && (
        <StudentSearch
          value={search}
          onChange={setSearch}
          noResults={visibleStudents.length === 0}
        />
      )}

      {students.length > 0 && (
        <>
          <div
            className={`overflow-x-auto rounded-xl border border-slate-200 bg-white ${
              visibleStudents.length === 0 ? "hidden" : ""
            }`}
          >
            <table className="w-full text-left">
              <thead className="border-b border-slate-200 bg-slate-50 text-sm text-slate-600">
                <tr>
                  <th scope="col" className="px-3 py-3.5 font-semibold sm:px-5">Class</th>
                  <th scope="col" className="px-3 py-3.5 font-semibold sm:px-5">Roll</th>
                  <th scope="col" className="px-3 py-3.5 font-semibold sm:px-5">Name</th>
                  <th scope="col" className="px-3 py-3.5 font-semibold sm:px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {visibleStudents.map((student) => (
                  <tr key={student.studentId}>
                    <td className="px-3 py-3 sm:px-5">{student.className}</td>
                    <td className="px-3 py-3 sm:px-5">{student.rollNo}</td>
                    <td className="px-3 py-3 font-medium sm:px-5">{student.name}</td>
                    <td className="px-3 py-3 sm:px-5">
                      <div
                        role="group"
                        aria-label={`Status of ${student.name}`}
                        className="flex flex-col gap-2 sm:flex-row"
                      >
                        {options.map((option) => {
                          const isActive = marks[student.studentId] === option.value;

                          return (
                            <button
                              key={option.value}
                              type="button"
                              aria-pressed={isActive}
                              disabled={saving}
                              onClick={() => handleMark(student.studentId, option.value)}
                              className={`h-11 w-24 cursor-pointer rounded-lg border font-medium ${
                                isActive
                                  ? option.activeClass
                                  : "border-slate-300 bg-white text-slate-600 hover:bg-slate-100"
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-slate-700">
              <strong>{presentCount}</strong> present,{" "}
              <strong>{absentCount}</strong> absent,{" "}
              <strong>{unmarkedCount}</strong> not marked
            </p>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !hasChanges}
              className="h-11 cursor-pointer rounded-lg bg-brand px-6 font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save attendance"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AttendancePage;