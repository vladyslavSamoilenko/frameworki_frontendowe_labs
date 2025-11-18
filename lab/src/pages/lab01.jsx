import { useState } from 'react'
import '../App.css'
import { data as people } from '../module-data.js';
import ProfileGrid from "../components/ProfileGrid";
import 'bootstrap/dist/css/bootstrap.min.css';


function Lab01() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ProfileGrid columns={3} items={people} />
    </>
  )
}

export default Lab01
