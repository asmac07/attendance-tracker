import { useState } from "react";

const useClassFilter = (students) => {
  const [chosenClass, setChosenClass] = useState("");

  const counts = new Map();
  students.forEach((student) => {
    counts.set(student.className, (counts.get(student.className) ?? 0) + 1);
  });

  const classes = [...counts].map(([name, count]) => ({ name, count }));
  const selectedClass = counts.has(chosenClass) ? chosenClass : "";
  const visibleStudents = selectedClass
    ? students.filter((student) => student.className === selectedClass)
    : students;

  return { classes, selectedClass, setSelectedClass: setChosenClass, visibleStudents };
};

export default useClassFilter;