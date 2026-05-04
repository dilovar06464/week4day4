import React from 'react'
import { NavLink } from "react-router";
const navLists =[
    {
        path:'/',
        title:"Главное",
    },
    {
        path:'/dostavka',
        title:"Доставка",

    },
    {
        path:'/kontakti',
        title:'Контакты',
    },
    {
        path:'/otcheti',
        title:'Отчеты',
    }
]

export default function Navlists() {
  return (
    <div className='flex gap-12'>
       {navLists.map((navList) => (
        <NavLink
          style={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
            color: isActive ? "#2563eb" : "#111827",
            textDecoration: isActive ? "underline" : "none",
            textUnderlineOffset: 5,
          })}
          key={navList.title}
          to={navList.path}
        >
          {navList.title}
        </NavLink>
      ))}
    </div>
  )
}
