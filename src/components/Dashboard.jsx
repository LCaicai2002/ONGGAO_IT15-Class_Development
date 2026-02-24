import programs from "../data/programs";
import subjects from "../data/subjects";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

function Dashboard() {
  const totalPrograms = programs.length;
  const totalSubjects = subjects.length;
  const activePrograms = programs.filter(p => p.status === "active").length;
  const inactivePrograms = totalPrograms - activePrograms;
  const subjectsWithPrereq = subjects.filter(s => s.prerequisites && s.prerequisites.length > 0).length;


  const programStatusData = [
    { name: "Active", value: activePrograms },
    { name: "Inactive", value: inactivePrograms }
  ];

  const COLORS = ["#f006969d", "#c508eb"];

  
  const subjectsPerSemester = subjects.reduce((acc, subj) => {
    acc[subj.semester] = (acc[subj.semester] || 0) + 1;
    return acc;
  }, {});

  
  const recentPrograms = [...programs].sort((a, b) => b.id - a.id).slice(0, 3);

 
  const recentSubjects = [...subjects].sort((a, b) => b.id - a.id).slice(0, 3);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div style={{ border: "1px solid #ccc", padding: "20px", width: "200px", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
          <h4>Total Programs</h4>
          <h2>{totalPrograms}</h2>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "20px", width: "200px", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
          <h4>Total Subjects</h4>
          <h2>{totalSubjects}</h2>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "20px", width: "200px", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
          <h4>Active Programs</h4>
          <h2>{activePrograms}</h2>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "20px", width: "200px", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
          <h4>Inactive Programs</h4>
          <h2>{inactivePrograms}</h2>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "20px", width: "200px", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
          <h4>Subjects with Pre-Req</h4>
          <h2>{subjectsWithPrereq}</h2>
        </div>
      </div>

      <h3 style={{ marginTop: "30px" }}>Program Status</h3>
      <PieChart width={300} height={250}>
        <Pie
          data={programStatusData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          label
        >
          {programStatusData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>

      <h3 style={{ marginTop: "30px" }}>Subjects Per Semester</h3>
      {Object.entries(subjectsPerSemester).map(([semester, count]) => (
        <p key={semester}>{semester} Semester: {count}</p>
      ))}

      <h3 style={{ marginTop: "30px" }}>Recently Added Programs</h3>
      <ul>
        {recentPrograms.map(p => <li key={p.id}>{p.code} - {p.name}</li>)}
      </ul>

      <h3 style={{ marginTop: "20px" }}>Recently Added Subjects</h3>
      <ul>
        {recentSubjects.map(s => <li key={s.id}>{s.code} - {s.title}</li>)}
      </ul>
    </div>
  );
}

export default Dashboard;