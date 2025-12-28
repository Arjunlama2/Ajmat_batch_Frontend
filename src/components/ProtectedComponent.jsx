
//higher order component HOC
//is a component that can accept the componet and return the componet 

import { Outlet } from "react-router";

// function ProtectedComponent({ children }) {
//   const isAuthenticated = true; // example condition

//   if (!isAuthenticated) {
//     return <h2>Access Denied</h2>
//   }

//   return children
// }

// export default ProtectedComponent

function ProtectedComponent() {
  const isAuthenticated = true; // example condition

  if (!isAuthenticated) {
    return <h2>Access Denied</h2>
  }

  return <Outlet/>
}

export default ProtectedComponent
