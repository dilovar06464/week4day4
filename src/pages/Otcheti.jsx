
import { Box, Button, TextField, Container,Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Item from '../components/Item'
import { Base_url, IMAGE_URL } from '../components/Config';
import axios from 'axios';
import AddModal from '../components/AddModal';
import EditModal from '../components/EditModal';
import AddIcon from '@mui/icons-material/Add';
import { Link } from "react-router";

// import InfoModal from '../components/InfoModal';

 export default function Otcheti() {
const [search, setSearch]=useState("");
const [todos, setTodos]=useState([])
const [open, setOpen]=useState(false)
const [openEdit, setOpenEdit] =useState(false)
const [name, setName]=useState("")
const [desc, setDesc]=useState("")
const [file,setFile]=useState(null)

const [nameEdit, setNameEdit]=useState("")
const [descEdit, setDescEdit]=useState("")
const [fileEdit, setFileEdit]= useState('')
const [idx, setIdx]=useState(null)


  //   const [openInfo, setOpenInfo] = useState(false);
  // const [user, setUser] = useState({});

async function getTodos(search) {
    try {
        const { data} = await axios.get(`${Base_url}?query=${search}`);
        setTodos(data.data)
    } catch (error) {
        console.error(error)
    }
    
}

async function deleteTodo(id) {
    try {
        await axios.delete(`${Base_url}?id=${id}`);
        getTodos();
    } catch (error) {
        console.error(error)
    }
    
}

async function postTodo() {
    
    let formData = new FormData();
    formData.append("Name", name)
    formData.append("Description", desc);
    formData.append("Images", file);
    try {
        await axios.post(Base_url, formData);
        getTodos()
        setOpen(false)  
    } catch (error) {
        console.error(error);
    }
    
}

function handleOpenEdit(todo){
    setIdx(todo.id);
    setNameEdit(todo.name)
    setDescEdit(todo.description);
    setOpenEdit(true);
}

async function putTodo() {
    let update={
        id:idx,
        Name:nameEdit,
        Description:descEdit
    }
    try {
        await axios.put(Base_url, update)
        getTodos();
        setOpenEdit(false);
    } catch (error) {
        console.error(error)
    }
}


  // function handleInfo(user) {
  //   setOpenInfo(true);
  //   setUser(user);
  // }

useEffect(()=>{
    getTodos(search);
}, [search]);

 
  return (
     <div className="bg-white min-h-screen text-black font-sans">
      <Container maxWidth="lg" sx={{ py: 8 }}>
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-end md:items-center mb-12 border-b border-gray-800 pb-8 gap-6">
          <Box>
            <Typography variant="h2" sx={{ fontWeight: 800, letterSpacing: '-1px', mb: 1 }}>
              
            </Typography>
            <Typography variant="body2" sx={{ color: 'gray' }}>
              Latest updates and real estate news
            </Typography>
          </Box>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-grow">
              <input 
                value={search}
                onChange={({ target }) => setSearch(target.value)}
                type="text" 
                placeholder="Search posts..." 
                className="bg-white border border-gray-700 rounded-lg py-3 px-5 w-full md:w-80 text-sm focus:outline-none focus:border-[#F4BB44] transition-all"
              />
              <span className="absolute right-4 top-3.5 opacity-40">🔍</span>
            </div>
            
            <Button 
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpen(true)}
              sx={{
                bgcolor: '#F4BB44',
                color: 'black',
                fontWeight: 'bold',
                px: 3,
                py: 1.5,
                borderRadius: '8px',
                '&:hover': { bgcolor: '#e0a930' }
              }}
            >
              Add Post
            </Button>
          </div>
        </header>

        {/* Grid Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <Item 
                key={todo.id}
                
                item={todo}
                onDelete={() => deleteTodo(todo.id)}
                onEdit={() => handleOpenEdit(todo)}
              
              />
             
            ))
          ) : (
            <Box sx={{ gridColumn: '1/-1', textAlign: 'center', py: 10, opacity: 0.5 }}>
              <Typography variant="h6">No posts found</Typography>
            </Box>
          )}
        </div>

        {/* Modern Pagination */}
        <div className="flex justify-center items-center gap-2 mt-20">
          <button className="p-2 hover:text-[#F4BB44] transition-colors">← Prev</button>
          {[1, 2, 3].map((num) => (
            <button 
              key={num}
              className={`w-10 h-10 rounded-full transition-all ${num === 1 ? 'bg-[#F4BB44] text-black font-bold' : 'hover:bg-gray-800'}`}
            >
              {num}
            </button>
          ))}
          <span className="px-2 text-gray-600">...</span>
          <button className="p-2 hover:text-[#F4BB44] transition-colors">Next →</button>
        </div>

        {/* Modals */}
        <AddModal
          name={name} setName={setName}
          desc={desc} setDesc={setDesc}
          file={file} setFile={setFile}
          open={open} setOpen={setOpen}
          addUser={postTodo}
        />   

        <EditModal
          nameEdit={nameEdit} setNameEdit={setNameEdit}
          descEdit={descEdit} setDescEdit={setDescEdit}
          fileEdit={fileEdit} setFileEdit={setFileEdit}
          openEdit={openEdit} setOpenEdit={setOpenEdit}
          handleOpenEdit={putTodo}
        />
        {/* <InfoModal
        openInfo={openInfo}
        setOpenInfo={setOpenInfo}
        user={user}
        /> */}


      </Container>
    </div>
  )
}
