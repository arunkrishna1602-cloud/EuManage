"use client";
import { useEffect, useMemo, useState } from "react";

type Student = { id: number; name: string; email: string; department: string; year: string; status: string };
const empty = { name: "", email: "", department: "Computer Science", year: "1st Year", status: "Active" };

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(true);
  const [message, setMessage] = useState("");
  async function load() {
    setBusy(true);
    try { const r = await fetch("/api/students"); if (!r.ok) throw new Error("API unavailable"); setStudents(await r.json()); }
    catch { setMessage("Connect PostgreSQL and run the setup commands in README.md."); }
    finally { setBusy(false); }
  }
  useEffect(() => { load(); }, []);
  const visible = useMemo(() => students.filter(s => [s.name,s.email,s.department].join(" ").toLowerCase().includes(query.toLowerCase())), [students,query]);
  async function save(e: React.FormEvent) {
    e.preventDefault(); setMessage("");
    const url = editing ? `/api/students/${editing}` : "/api/students";
    try {
      const r = await fetch(url,{method:editing?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
      const data = await r.json(); if (!r.ok) throw new Error(data.error || "Could not save student");
      setForm(empty); setEditing(null); setMessage(editing ? "Student updated." : "Student added."); await load();
    } catch (err) { setMessage(err instanceof Error ? err.message : "Something went wrong."); }
  }
  async function remove(id:number) {
    if (!confirm("Delete this student record?")) return;
    const r = await fetch(`/api/students/${id}`,{method:"DELETE"});
    if (r.ok) { setMessage("Student deleted."); await load(); } else setMessage("Unable to delete student.");
  }
  function edit(s:Student) { setEditing(s.id); setForm({name:s.name,email:s.email,department:s.department,year:s.year,status:s.status}); window.scrollTo({top:0,behavior:"smooth"}); }
  return <main className="shell">
    <aside className="sidebar"><div className="brand"><span className="brand-mark">E</span><span>EduManage<small>INSTITUTION PORTAL</small></span></div><div className="nav-label">WORKSPACE</div><a className="nav active">▦　Dashboard</a><a className="nav">♙　Students</a><a className="nav">▤　Academics</a><a className="nav">◷　Attendance</a><a className="nav">▣　Examinations</a><a className="nav">₹　Fees</a><div className="side-bottom">Education management<br/><b>One place. Every record.</b></div></aside>
    <section className="main"><header className="topbar"><div><span className="crumb">Workspace / Overview</span><h1>Dashboard</h1></div><div className="profile"><span className="avatar">A</span><span><b>Administrator</b><small>System admin</small></span></div></header>
    <div className="welcome"><div><p className="eyebrow">INSTITUTION OVERVIEW</p><h2>Welcome back</h2><p>Manage student records from one simple workspace.</p></div><div className="welcome-icon">✦</div></div>
    <div className="stats"><article className="stat"><span>Total students</span><strong>{students.length}</strong><small>Registered records</small></article><article className="stat"><span>Active students</span><strong>{students.filter(s=>s.status==="Active").length}</strong><small>Currently active</small></article><article className="stat"><span>Departments</span><strong>{new Set(students.map(s=>s.department)).size}</strong><small>With student records</small></article><article className="stat"><span>Inactive students</span><strong>{students.filter(s=>s.status!=="Active").length}</strong><small>Other status</small></article></div>
    <section className="panel"><div className="panel-heading"><div><p className="eyebrow">STUDENT DIRECTORY</p><h3>{editing?"Update student":"Add a student"}</h3></div><span className="tag">STUDENT MANAGEMENT</span></div>
    <form className="student-form" onSubmit={save}><label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter student name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="student@example.com"/></label><label>Department<select value={form.department} onChange={e=>setForm({...form,department:e.target.value})}><option>Computer Science</option><option>Computer Science and Business Systems</option><option>Information Technology</option><option>Electronics</option><option>Mechanical</option><option>Electrical</option></select></label><label>Academic year<select value={form.year} onChange={e=>setForm({...form,year:e.target.value})}><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option></select></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Active</option><option>Inactive</option></select></label><div className="form-actions"><button className="primary" type="submit">{editing?"Save changes":"+ Add student"}</button>{editing&&<button className="secondary" type="button" onClick={()=>{setEditing(null);setForm(empty)}}>Cancel</button>}</div></form>
    {message&&<p className="notice">{message}</p>}</section>
    <section className="panel directory"><div className="directory-head"><div><p className="eyebrow">RECORDS</p><h3>All students <span className="count">{students.length}</span></h3></div><input className="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search students..."/></div>
    {busy?<p className="empty">Loading student records...</p>:visible.length===0?<p className="empty">No student records found. Add your first student above.</p>:<div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>DEPARTMENT</th><th>YEAR</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{visible.map(s=><tr key={s.id}><td><b>{s.name}</b><small className="email">{s.email}</small></td><td>{s.department}</td><td>{s.year}</td><td><span className={s.status==="Active"?"status":"status inactive"}>{s.status}</span></td><td><button className="link-btn" onClick={()=>edit(s)}>Edit</button><button className="link-btn danger" onClick={()=>remove(s.id)}>Delete</button></td></tr>)}</tbody></table></div>}</section>
    <footer>© {new Date().getFullYear()} EduManage · Student Management System</footer></section></main>;
}