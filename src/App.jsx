import { useState } from 'react'
import Navbar from './components/Navbar'
import Modal from './components/Modal'
import Studentlist from './components/Studentlist'

function App() {
  const [student, setStudent] = useState([
    {firstname: 'Jasmina', lastname: "Farhadova", course: 'Web programming' },
    {firstname: 'Dilnura', lastname: "Maqsudboyeva", course: 'Web programming' }
  ])

  const [modal, setModal] = useState(false)



  return (
    <>
      <Navbar setModal={setModal}/>
      <Studentlist student={student} />
      {modal && <Modal modal={modal} setModal={setModal} />}
    </>
  )
}


export default App
