import { useState } from "react";
import programs from "../data/programs";
import ProgramCard from "./ProgramCard";
import ProgramDetails from "./ProgramDetails";

function ProgramList() {
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const filteredPrograms = programs.filter(program => {
    const search = searchTerm.toLowerCase().trim();
    const matchesSearch =
      program.code.toLowerCase().includes(search) ||
      program.name.toLowerCase().includes(search);

    const matchesStatus = statusFilter ? program.status === statusFilter : true;
    const matchesType = typeFilter ? program.type === typeFilter : true;

    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Program Offerings</h2>

      {/* Filters & Search */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by code or name"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)} // 🔥 updates state as you type
        />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="under review">Under Review</option>
          <option value="phased out">Phased Out</option>
        </select>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          <option value="Bachelor's">Bachelor's</option>
          <option value="Diploma">Diploma</option>
        </select>
      </div>

      {/* Program Cards */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {filteredPrograms.length > 0 ? (
          filteredPrograms.map(program => (
            <ProgramCard
              key={program.id}
              program={program}
              onClick={setSelectedProgram}
            />
          ))
        ) : (
          <p>No programs found.</p>
        )}
      </div>

      {/* Program Details Modal */}
      {selectedProgram && (
        <ProgramDetails
          program={selectedProgram}
          onClose={() => setSelectedProgram(null)}
        />
      )}
    </div>
  );
}

export default ProgramList;