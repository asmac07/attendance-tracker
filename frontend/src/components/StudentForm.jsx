import { useState } from "react";
import api, { getErrorMessage } from "../services/api.js";
import FormField from "./FormField.jsx";

const StudentForm = ({ student, onSaved, onCancel }) => {
  const [form, setForm] = useState({
    name: student?.name ?? "",
    rollNo: student?.rollNo ?? "",
    className: student?.className ?? "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setFieldErrors({ ...fieldErrors, [name]: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const errors = {};
    if (!form.name.trim()) errors.name = "Enter the student's name.";
    if (!form.rollNo.trim()) errors.rollNo = "Enter the roll number.";
    if (!form.className.trim()) errors.className = "Enter the class.";
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) return;

    setSaving(true);

    try {
      const res = student
        ? await api.put(`/students/${student.studentId}`, form)
        : await api.post("/students", form);

      onSaved(res.data.message);
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-700">
          {error}
        </p>
      )}

      <FormField
        id="name"
        label="Student name"
        autoComplete="off"
        value={form.name}
        onChange={handleChange}
        error={fieldErrors.name}
      />

      <FormField
        id="rollNo"
        label="Roll number"
        autoComplete="off"
        value={form.rollNo}
        onChange={handleChange}
        error={fieldErrors.rollNo}
      />

      <FormField
        id="className"
        label="Class"
        autoComplete="off"
        value={form.className}
        onChange={handleChange}
        hint="For example, 10A"
        error={fieldErrors.className}
      />

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 cursor-pointer rounded-lg border border-slate-300 px-5 font-medium text-slate-700 hover:bg-slate-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="h-11 cursor-pointer rounded-lg bg-brand px-5 font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving..." : student ? "Save changes" : "Add student"}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;