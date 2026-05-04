import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import Home from './pages/Home'
import Dostavka from './pages/Dostavka'
import Kontakti from './pages/Kontakti'
import Otcheti from './pages/Otcheti'
import Details from './pages/Details'
import {Suspense } from "react";

export default function App() {
  let route = createBrowserRouter([
    {
      path:'/',
      element:<Layout/>,
      children:[
        {
          index:true,
          element:(
           <Suspense fallback={<div>Load...</div>}>
              <Home />
            </Suspense>
          ),
        },
        {
          path:"/dostavka",
          element:(
            <Suspense fallback={<div>Load...</div>}>

           <Dostavka/>
            </Suspense>
          ),
         
        },
        {
          path:"/kontakti",
          element:(
            <Suspense fallback={<div>Load...</div>}>

          <Kontakti/>
            </Suspense>
          ),
        },
        {
          path:'/otcheti',
          element:(
            <Suspense fallback={<div>Load...</div>}>

                   <Otcheti/>

            </Suspense>
          ),
        },
        {
           path: "details/:todosId",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Details />
            </Suspense>
          ),

        }
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={route}/>
    </div>
  )
}
