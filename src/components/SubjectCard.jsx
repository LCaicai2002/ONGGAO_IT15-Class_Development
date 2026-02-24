function SubjectCard({ subject, onClick }) {
  return (
    <div
      onClick={() => onClick(subject)}
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "8px",
        width: "220px",
        cursor: "pointer",
        backgroundColor: "#fdf5e6"
      }}
    >
      <h3>{subject.code}</h3>
      <p><strong>{subject.title}</strong></p>
      <p>Units: {subject.units}</p>
      <p>Semester: {subject.semester}</p>
      <p>Program: {subject.program}</p>
      {subject.prerequisites.length > 0 && <p>Pre-req: {subject.prerequisites.join(", ")}</p>}
      {subject.corequisites.length > 0 && <p>Co-req: {subject.corequisites.join(", ")}</p>}
      {subject.description && <p>{subject.description}</p>}
    </div>
  );
}

export default SubjectCard;