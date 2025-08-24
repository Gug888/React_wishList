export const Jobs = ({ jobs, sply, myjobs, delerbyId }) => {
    return (<div>
        <h1>Jobs</h1>
        <table className="table table-warning table bordered">
            <thead>
                <tr>

                    <th>Name</th>
                    <th>Description</th>
                    <th>pricePerHour</th>
                    <th>technologies</th>
                    <th>Button</th>
                    <th>delete</th>
                </tr>
            </thead>
            <tbody>
                {jobs.map((elm, i) => {
                    return (<tr key={i}>
                        <td>{elm.name}</td>
                        <td>{elm.description}</td>
                        <td>{elm.pricePerHour}</td>
                       {/* join chem talis vorpeszi selecti @ntac@ hnaravor lini avelacnel ,ev nayev filtrel, */}

                        <td>{elm.technologies}</td>

                        
                        <td><button className="btn btn-success" onClick={() => sply(elm)} >Apply</button></td>
                        <td><button className="btn btn-danger" onClick={() => delerbyId(elm.id)}>delete</button></td>
                    </tr>)
                })}
            </tbody>
        </table>
    </div>)
}