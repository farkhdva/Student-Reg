import React from 'react'
import Modal from './Modal'

function Studentlist({ student }) {
	return (
		<div className='container'>
			<table className='table_student'>
				<thead>
					<tr>
						<th>T/R</th>
						<th>Last Name</th>
						<th>First Name</th>
						<th>Course</th>
						<th>Action</th>
					</tr>
				</thead>
				<tbody>
					{student.map((item, index) => {
						return (
							<tr>
								<td>{index + 1}</td>
								<td>{item.firstname}</td>
								<td>{item.lastname}</td>
								<td>{item.course}</td>
								<td>
									<button style={{ marginRight: "10px" }}>Edit</button>
									<button>Delete</button>
								</td>
							</tr>
						)
					})}
				</tbody>
			</table>
		</div>
	)
}

export default Studentlist