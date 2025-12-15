import { useState } from 'react'
import Card from './components/card'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

function App() {
  // const [count, setCount] = useState(0)
  const users=[
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1588&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero ipsa amet exercitationem tempora?',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1589697515338-9ef6f4399fe6?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero ipsa amet exercitationem tempora?',
      tag:'Hero'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1763120206775-2d6ece46fe49?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero ipsa amet exercitationem tempora?',
      tag:'Zero'
    },
     {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1588&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero ipsa amet exercitationem tempora?',
      tag:'Satisfied'
    },
     {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1588&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero ipsa amet exercitationem tempora?',
      tag:'Satisfied'
    },
     {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1588&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero ipsa amet exercitationem tempora?',
      tag:'Satisfied'
    },
     {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1588&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero ipsa amet exercitationem tempora?',
      tag:'Satisfied'
    },
  ]

  return (
    
      <div>
        <Section1 users={users}/>
        <Section2/>
        {/* <Card/>> */}
        </div>
  
  )
}

export default App
