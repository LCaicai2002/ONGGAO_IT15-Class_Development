import { useState } from "react";
import subjects from "../data/subjects";
import SubjectCard from "./SubjectCard";
import SubjectDetails from "./SubjectDetails";

function SubjectList() {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("");
  const [programFilter, setProgramFilter] = useState("");
  const [unitsFilter, setUnitsFilter] = useState("");
  const [preReqFilter, setPreReqFilter] = useState(""); 

 
  const filteredSubjects = subjects.filter((s) => {
    const search = searchTerm.toLowerCase().trim();
    const matchesSearch =
      s.code.toLowerCase().includes(search) ||
      s.title.toLowerCase().includes(search);

    const matchesSemester = semesterFilter
      ? s.semester === Number(semesterFilter)
      : true;

    const matchesProgram = programFilter ? s.program === programFilter : true;
    const matchesUnits = unitsFilter ? s.units === Number(unitsFilter) : true;

    const matchesPreReq = preReqFilter
      ? preReqFilter === "with"
        ? (s.prerequisites?.length ?? 0) > 0
        : !(s.prerequisites?.length ?? 0) > 0
      : true;

    return (
      matchesSearch &&
      matchesSemester &&
      matchesProgram &&
      matchesUnits &&
      matchesPreReq
    );
  });

  const semesters = [...new Set(subjects.map((s) => s.semester))];
  const programs = [...new Set(subjects.map((s) => s.program))];

 
  const subjectsByYear = filteredSubjects.reduce((acc, s) => {
    const year = s.year || 1; 
    if (!acc[year]) acc[year] = [];
    acc[year].push(s);
    return acc;
  }, {});

  const years = [1, 2, 3, 4]; 
  return (
    <div style={{ padding: "20px" }}>
      <h2>Subject Offerings</h2>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        <input
          placeholder="Search code or title"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          value={semesterFilter}
          onChange={(e) => setSemesterFilter(e.target.value)}
        >
          <option value="">All Semesters</option>
          {semesters.map((sem) => (
            <option key={sem} value={sem}>
              {sem}
            </option>
          ))}
        </select>
        <select
          value={programFilter}
          onChange={(e) => setProgramFilter(e.target.value)}
        >
          <option value="">All Programs</option>
          {programs.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <input
          placeholder="Units"
          type="number"
          value={unitsFilter}
          onChange={(e) => setUnitsFilter(e.target.value)}
          style={{ width: "80px" }}
        />
        <select
          value={preReqFilter}
          onChange={(e) => setPreReqFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="with">With Pre-req</option>
          <option value="without">Without Pre-req</option>
        </select>
      </div>

      {/* Subjects grouped by year */}
      {years.map((y) => (
        <div key={y} style={{ marginBottom: "30px" }}>
          <h3>
            {y}
            {getOrdinal(y)} Year
          </h3>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {subjectsByYear[y]?.length ? (
              subjectsByYear[y].map((s) => (
                <SubjectCard
                  key={s.id}
                  subject={s}
                  onClick={setSelectedSubject}
                />
              ))
            ) : (
              <p>No subjects match search</p>
            )}
          </div>
        </div>
      ))}

      {/* Subject details modal */}
      {selectedSubject && (
        <SubjectDetails
          subject={selectedSubject}
          onClose={() => setSelectedSubject(null)}
        />
      )}
    </div>
  );
}


function getOrdinal(n) {
  switch (n) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

export default SubjectList;