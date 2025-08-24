import React from "react"
import App from "../App"

export const Addjob = ({ save, setObj, obj,technologies}) => {
   return (<div className="form-control" style={{ background: "orange", display: "flex", justifyContent: "space-evenly" }}>
      <input type="text" placeholder="...addName" value={obj.name} onChange={e => setObj({ ...obj, name: e.target.value })} />
      <input type="text" placeholder="...addDescription" value={obj.description} onChange={e => setObj({ ...obj, description: e.target.value })} />
      <input type="text" placeholder="...addPrice" value={obj.pricePerHour} onChange={e => setObj({ ...obj, pricePerHour: e.target.value })} />
      {/* <input type="text" placeholder="...addTechnologies" value={obj.technologies} onChange={e => setObj({ ...obj, technologies: e.target.value })} /> */}
      <select onChange={e=>setObj({...obj, technologies: e.target.value})}>
         <option value="" hidden>All Technologies</option>
            {technologies.map((elm,i)=>{
               return(<option value={elm} key={i}>{elm}</option>)
            })}
         
      </select>
      <button onClick={save} className="btn btn-primary">Save</button>
   </div>)

}