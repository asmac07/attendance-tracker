import { useEffect, useState } from "react";
import ClassFilter from "../components/ClassFilter.jsx";
import Modal from "../components/Modal.jsx";
import StudentForm from "../components/StudentForm.jsx";
import StudentSearch from "../components/StudentSearch.jsx";
import useClassFilter from "../hooks/useClassFilter.js";
import api, { getErrorMessage } from "../services/api.js";

const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reloadCount, setReloadCount] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [formStudent, setFormStudent] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const {
    classes,
    selectedClass,
    setSelectedClass,
    search,
    setSearch,
    visibleStudents,
  } = useClassFilter(students);

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const res = await api.get("/students");
        setStudents(res.data.data);
        setError("");
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadStudents();
  }, [reloadCount]);

  const openForm = (student) => {
    setNotice("");
    setFormStudent(student);
    setFormOpen(true);
  };

  const openDelete = (student) => {
    setNotice("");
    setDeleteError("");
    setStudentToDelete(student);
  };

  const finishChange = (message) => {
    setFormOpen(false);
    setStudentToDelete(null);
    setNotice(message);
    setReloadCount((count) => count + 1);
  };

  const handleDelete = async () => {
    setDeleteError("");
    setDeleting(true);

    try {
      const res = await api.delete(`/students/${studentToDelete.studentId}`);
      finishChange(res.data.message);
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1>Students</h1>
        <button
          type="button"
          onClick={() => openForm(null)}
          className="h-11 cursor-pointer rounded-lg bg-brand px-5 font-semibold text-white hover:bg-brand-dark"
        >
          Add student
        </button>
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

      {loading && <p className="text-slate-600">Loading students...</p>}

      {!loading && !error && students.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
          <p className="text-lg font-semibold">No students yet</p>
          <p className="mt-1 text-slate-600">
            Add your first student to start marking attendance.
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

      {visibleStudents.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left">
            <thead className="border-b border-slate-200 bg-slate-50 text-sm text-slate-600">
              <tr>
                <th scope="col" className="px-3 sm:px-5 py-3.5 font-semibold">Class</th>
                <th scope="col" className="px-3 sm:px-5 py-3.5 font-semibold whitespace-nowrap">Roll no.</th>
                <th scope="col" className="px-3 sm:px-5 py-3.5 font-semibold">Name</th>
                <th scope="col" className="px-3 sm:px-5 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleStudents.map((student) => (
                <tr key={student.studentId}>
                  <td className="px-3 sm:px-5 py-3">{student.className}</td>
                  <td className="px-3 sm:px-5 py-3">{student.rollNo}</td>
                  <td className="px-3 sm:px-5 py-3 font-medium">{student.name}</td>
                  <td className="px-3 sm:px-5 py-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openForm(student)}
                      aria-label={`Edit ${student.name}`}
                      className="cursor-pointer rounded-lg px-2 py-2 font-medium sm:px-3 text-brand hover:bg-blue-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => openDelete(student)}
                      aria-label={`Delete ${student.name}`}
                      className="cursor-pointer rounded-lg px-2 py-2 font-medium sm:px-3 text-absent hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {formOpen && (
        <Modal
          title={formStudent ? "Edit student" : "Add student"}
          onClose={() => setFormOpen(false)}
        >
          <StudentForm
            student={formStudent}
            onSaved={finishChange}
            onCancel={() => setFormOpen(false)}
          />
        </Modal>
      )}

      {studentToDelete && (
        <Modal
          title={`Delete ${studentToDelete.name}?`}
          onClose={() => setStudentToDelete(null)}
        >
          <p className="text-slate-600">
            This also deletes all of this student&apos;s attendance records. You
            cannot undo this.
          </p>

          {deleteError && (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-red-700">
              {deleteError}
            </p>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setStudentToDelete(null)}
              className="h-11 cursor-pointer rounded-lg border border-slate-300 px-5 font-medium text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="h-11 cursor-pointer rounded-lg bg-absent px-5 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {deleting ? "Deleting..." : "Delete student"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default StudentsPage;