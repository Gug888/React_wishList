import React, { useEffect, useState } from "react";
import { Jobs } from "./component/Jobs";
import { MyJobs } from "./component/MyJobs";
import { Addjob } from "./component/Addjob";

function App() {
  const technologies = ["HTML", "CSS", 'GITHUB', "Node", "JS", "React",'C#',"C++"]
  const [jobs, setJobs] = useState([
    { id: 1, name: "Anna", description: "Good", pricePerHour: 250, technologies: ['HTML', 'CSS'] },
    { id: 2, name: "Violet", description: "Curious", pricePerHour: 450, technologies: ["JS", 'CSS', 'GITHUB'] },
    { id: 4, name: "Vivien", description: "Nice", pricePerHour: 900, technologies: ["JS", "React"] },
    { id: 3, name: "Viktor", description: "Big interest", pricePerHour: 550, technologies: ["Node","C++"] },
    { id: 5, name: "Ivan", description: "hardworker", pricePerHour: 950, technologies: ["Node", "GITHUB", 'C#'] },
  ])
  const [myjobs, setMyjobs] = useState([])

  const [clone, setClone] = useState([...jobs])

  const sply = (data) => {
    if (myjobs.some(elm => elm.id == data.id)) {
      alert("this element has in MyJobs ")
    }
    else {
      setMyjobs([...myjobs, data])
    }
  }
  const delerbyId = (id) => {
    setJobs([...jobs.filter(elm => elm.id != id)])
    setClone([...jobs.filter(elm => elm.id != id)])
    setMyjobs([...myjobs.filter(elm => elm.id != id)])

  }
  const cancelByID = (id) => {
    setMyjobs([...jobs.filter(elm => elm.id != id)])
    setMyjobs([...myjobs.filter(elm => elm.id != id)])
  }
  const search = (text) => {
    setClone([...jobs.filter(elm => elm.pricePerHour > text)])


  }
  const serch = (techno) => {
    setClone([...jobs.filter(elm => elm.technologies.includes(techno))])
  }
  const [obj, setObj] = useState({ name: "", description: "", pricePerHour: "", technologies: "" })
  const save = () => {
    const data = { ...obj, id: Date.now() }
    setJobs([...jobs, data])
    setClone([...clone, data])
    setObj({ name: "", description: "", pricePerHour: "", technologies: "" })
  }
  return (
    <div className="container">
      <select className="form-control" onChange={(ep) => serch(ep.target.value)}>
        <option value='' hidden>All skills</option>
        {technologies.map((elm, i) => {
          return (<option value={elm} key={i}>{elm} </option>)
        })}

      </select>
      <hr />
      <input className="form-control" placeholder="pricePerHour..." onChange={(e) => search(e.target.value)} />
      <hr />
      <div className="row">
        <div className="col border border-3">
          <Jobs jobs={clone} sply={sply} myjobs={myjobs}  delerbyId={delerbyId} />
        </div>
        <div className="col border border-3">
          <MyJobs myjobs={myjobs} cancelByID={cancelByID} />
        </div>
      </div>
      <Addjob save={save} setClone={setClone} setObj={setObj} technologies={technologies} obj={obj}/>
    </div>
  );
}

export default App;
