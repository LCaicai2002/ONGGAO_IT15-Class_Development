function SubjectDetails({ subject, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
          width: "500px",
          maxHeight: "80vh",
          overflowY: "auto",
          position: "relative"
        }}
      >
        <button
          onClick={onClose}
          style={{ position: "absolute", top: 10, right: 10, cursor: "pointer" }}
        >
          ✖
        </button>

        <h2>{subject.code} - {subject.title}</h2>
        <p><strong>Units:</strong> {subject.units}</p>
        <p><strong>Semester/Term Offered:</strong> {subject.semester}</p>
        <p><strong>Program:</strong> {subject.program}</p>
        <p><strong>Pre-requisites:</strong> {subject.prerequisites.length ? subject.prerequisites.join(", ") : "None"}</p>
        <p><strong>Co-requisites:</strong> {subject.corequisites?.length ? subject.corequisites.join(", ") : "None"}</p>
        {subject.description && <p><strong>Description:</strong> {subject.description}</p>}
      </div>
    </div>
  );
}

export default SubjectDetails;