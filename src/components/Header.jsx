import React, { useState } from 'react'
import { Link } from 'react-router'
import { CiMenuBurger } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";


const navlinks = [
    {
        title: "Home",
        path: "/"
    },
    {
        title: "About",
        path: "/about"
    },
    {
        title: "Services",
        path: "/services"
    }
]


// function Header({data}) {
//     function Header(props) {
// const navlinks=props.data
//   return (

//     <>

//     <div className='flex justify-between mx-2 bg-red-500'>
//         <div>logo</div>
//         <nav className='hidden md:flex  list-none gap-8'>
//             {
//                 navlinks.map((el,index)=>{
//                     return <li key={el.title}> <Link to={el.path}> {el.title}</Link></li>
//                 })
//             }
//         </nav>
//         <div>buttons</div>
//     </div>
//     </>
//   )
// }

// export default Header




function Header() {
    const [isToggled, setisToggled] = useState(false)
    return (

        <>

            <div className='flex justify-between mx-2 bg-green-300'>
                <div>logo</div>
                <nav className='hidden md:flex  list-none gap-8'>
                    {
                        navlinks.map((el, index) => {
                            return <li key={el.title}> <Link to={el.path}> {el.title}</Link></li>
                        })
                    }
                </nav>
                <div className='hidden  md:block'>buttons</div>
                <div className='fixed top-2 right-2 md:hidden'>


                    {
                        isToggled ? <RxCross1 className='text-2xl' onClick={()=>setisToggled(false)}/> : <CiMenuBurger className='text-2xl ' onClick={()=>setisToggled(true)} />
                    }


                </div>

                <div className={`fixed h-screen w-1/2 bg-red-600 right-0 top-10 md:hidden ${!isToggled?"translate-x-[400px]":''} '`}>
<div className=''>
    {
        navlinks.map((el)=>{
             return <li key={el.title}> <Link to={el.path}> {el.title}</Link></li>
        })
    }
</div>
                </div>
            </div>
        </>
    )
}

export default Header