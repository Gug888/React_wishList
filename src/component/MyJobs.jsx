export const MyJobs = ({ myjobs, cancelByID }) => {
    return (<div>
        <h1>My Jobs</h1>
        <table className="table table-danger table-bordered">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>pricePerHour</th>
                    <th>technologies</th>
                    <th>Button</th>
                </tr>
            </thead>
            <tbody>
                {myjobs.map((elm, i) => {
                    return (<tr key={i}>
                        <td>{elm.name}</td>
                        <td>{elm.description}</td>
                        <td>{elm.pricePerHour}</td>
                        <td> {elm.technologies}</td>
                        <td><button className="btn btn-warning" onClick={() => cancelByID(elm.id)}>Cancel</button></td>
                    </tr>)
                })}
            </tbody>

        </table>
    </div>)
}