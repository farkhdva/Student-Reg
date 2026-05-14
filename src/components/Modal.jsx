import React from 'react'

function Modal({ modal, setModal }) {
  return (
    <div className='modal-container'>
      <div className="modal">
        <div className="modal-head">
          <h2>Add Student</h2>
          <button onClick={() => setModal(false)} style={{border:'none',background:'white',fontSize:'15px'}}>❌</button>
        </div>
        <div className="modal-body">
          <form action="">
            <input type="text" placeholder='Name' />
            <input type="text" placeholder='FirstName' />
            <input type="number" placeholder='Age' />
            <button>Add</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Modal