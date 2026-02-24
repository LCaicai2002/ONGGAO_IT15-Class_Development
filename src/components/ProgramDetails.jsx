import { useState } from "react";
import subjects from "../data/subjects";

function ProgramDetails({ program, onClose }) {
  const [searchTerm, setSearchTerm] = useState("");

  const programSubjects = subjects.filter(
    (s) =>
      s.program === program.code &&
      (s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.code.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const subjectsByYear = programSubjects.reduce((acc, s) => {
    if (!acc[s.year]) acc[s.year] = {};
    if (!acc[s.year][s.semester]) acc[s.year][s.semester] = [];
    acc[s.year][s.semester].push(s);
    return acc;
  }, {});

  const years = [1, 2, 3, 4];
  const semesters = ["1st Semester", "2nd Semester"];

  const statusColor = { active: "green", "under review": "orange", "phased out": "red" };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex", justifyContent: "center", alignItems: "center",
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: "white", padding: "20px", borderRadius: "8px",
        width: "600px", maxHeight: "80vh", overflowY: "auto", position: "relative"
      }}>
        <button onClick={onClose} style={{ position:"absolute", top:10, right:10, cursor:"pointer" }}>✖</button>

        <h2>{program.code} - {program.name}</h2>
        <p><strong>Description:</strong> {program.description}</p>
        <p><strong>Type:</strong> {program.type}</p>
        <p><strong>Duration:</strong> {program.duration}</p>
        <p><strong>Total Units:</strong> {program.totalUnits}</p>
        <p><strong>Status:</strong>{" "}
          <span style={{
            padding:"3px 8px", borderRadius:"12px",
            backgroundColor: statusColor[program.status] || "gray",
            color:"white", fontWeight:"bold"
          }}>{program.status.toUpperCase()}</span>
        </p>

        <div style={{margin:"15px 0"}}>
          <input type="text" placeholder="Search subjects..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{width:"100%",padding:"5px"}} />
        </div>

        <h3>Year Levels & Subjects</h3>
        {years.map(year => (
          <div key={year} style={{marginBottom:"10px"}}>
            <h4>{year}{year===1?"st":year===2?"nd":year===3?"rd":"th"} Year</h4>
            {subjectsByYear[year] ? semesters.map(sem => (
              <div key={sem} style={{marginLeft:"15px", marginBottom:"10px"}}>
                <h5>{sem}</h5>
                {subjectsByYear[year][sem]?.length ? (
                  <ul>
                    {subjectsByYear[year][sem].map(subj => (
                      <li key={subj.id}>
                        <strong>{subj.code} - {subj.title}</strong> ({subj.units} units)  
                        {subj.prerequisites?.length > 0 && (
                          <span style={{marginLeft:"5px", fontStyle:"italic"}}> | Pre-req: {subj.prerequisites.join(", ")}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : <p style={{fontStyle:"italic",color:"gray"}}>No subjects in this semester</p>}
              </div>
            )) : <p style={{fontStyle:"italic",color:"gray"}}>No subjects match search</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgramDetails;