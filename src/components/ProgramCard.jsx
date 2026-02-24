function ProgramCard({ program, onClick }) {
  return (
    <div
      onClick={() => onClick(program)}
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "8px",
        width: "220px",
        cursor: "pointer",
        backgroundColor: "#f0f8ff",
      }}
    >
      <h3>{program.code}</h3>
      <p><strong>{program.name}</strong></p>
      <p>Type: {program.type}</p>
      <p>Duration: {program.duration}</p>
      <p>Total Units: {program.totalUnits}</p>
      <p>Status: {program.status}</p>
    </div>
  );
}

export default ProgramCard;