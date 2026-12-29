import { useState } from "react";

const matchesSearch = (student, searchText) =>
  student.name.toLowerCase().includes(searchText) ||
  student.rollNo.toLowerCase().startsWith(searchText);

const useClassFilter = (students) => {
  const [chosenClass, setChosenClass] = useState("");
  const [search, setSearch] = useState("");

  const counts = new Map();
  students.forEach((student) => {
    counts.set(student.className, (counts.get(student.className) ?? 0) + 1);
  });

  const classes = [...counts].map(([name, count]) => ({ name, count }));
  const selectedClass = counts.has(chosenClass) ? chosenClass : "";
  const classStudents = selectedClass
    ? students.filter((student) => student.className === selectedClass)
    : students;

  const searchText = search.trim().toLowerCase();
  const visibleStudents = searchText
    ? classStudents.filter((student) => matchesSearch(student, searchText))
    : classStudents;

  return {
    classes,
    selectedClass,
    setSelectedClass: setChosenClass,
    search,
    setSearch,
    classStudents,
    visibleStudents,
  };
};

export default useClassFilter;