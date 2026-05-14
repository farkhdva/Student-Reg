import React from 'react'

function Navbar({ setModal }) {
  return (
	<div className='navbar'>
		<div className="container">
			<nav>
				<h2>Student</h2>
				  <button onClick={() => setModal(true)}>Add Student</button>
			</nav>
		</div>
	</div>
  )
}

export default Navbar
