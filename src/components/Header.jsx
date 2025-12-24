import React from 'react'
import { Link } from 'react-router'
const navlinks=[
    {
        title:"Home",
        path:"/"
    },
    {
        title:"About",
        path:"/about"
    },
      {
        title:"Services",
        path:"/services"
    }
]
function Header() {


  return (

    <>
    
    <div className='flex justify-between mx-2 bg-red-500'>
        <div>logo</div>
        <nav className='hidden md:flex  list-none gap-8'>
            {
                navlinks.map((el,index)=>{
                    return <li> <Link to={el.path}> {el.title}</Link></li>
                })
            }
        </nav>
        <div>buttons</div>
    </div>
    </>
  )
}

export default Header