import React from 'react'
import Home from './pages/Home'
import Dostavka from './pages/Dostavka'
import Kontakti from './pages/Kontakti'
import Otcheti from './pages/Otcheti'
import { NavLink } from 'react-router-dom'
import { Box, Typography, Button, InputBase, Badge, Divider } from '@mui/material';
import { Search, Phone, LocalMallOutlined, LocationOn, KeyboardArrowDown, GridView } from '@mui/icons-material';
import Navlists from './components/Navlists'

export default function Header() {
  return (
    <div>
   <header className="w-full bg-white font-sans">
      {/* Верхняя часть шапки */}
      <Box className="max-w-7xl mx-auto px-4 h-[70px] flex items-center justify-between">
        
        {/* Логотип и Слоган */}
        <Box className="flex items-center">
          <a href="/" className="flex items-center gap-2 no-underline">
            <Box className="w-9 h-9 bg-[#2563eb] rounded flex items-center justify-center">
              <Box className="w-4 h-4 border-2 border-white rotate-45" />
            </Box>
            <Typography className="font-bold text-xl text-gray-800 tracking-tighter">
              ПОСТАВЩИК
            </Typography>
          </a>
          <Divider orientation="vertical" flexItem className="mx-6 h-6 self-center" />
          <Typography className="text-gray-400 text-sm italic hidden md:block">
            От завода без посредников
          </Typography>
        </Box>

        {/* Навигация */}
        <Box className="hidden lg:flex items-center gap-10">
       
 
         <Navlists />
        
        </Box>

        {/* Телефон и Корзина */}
        <Box className="flex items-center gap-6">
          <Box className="flex items-center gap-2">
            <Phone className="text-[#2563eb] rotate-90" sx={{ fontSize: 20 }} />
            <Typography className="font-bold text-lg text-gray-800">
              8-800-550-01-09
            </Typography>
          </Box>
          <Box className="relative cursor-pointer">
            <LocalMallOutlined className="text-[#2563eb]" sx={{ fontSize: 28 }} />
            <Badge 
              badgeContent={0} 
              color="error" 
              className="absolute top-0 -right-1"
              sx={{ '& .MuiBadge-badge': { fontSize: 10, height: 16, minWidth: 16 } }}
            />
          </Box>
        </Box>
      </Box>

      {/* Нижняя часть шапки (Серая полоса) */}
      <Box className="bg-[#f3f4f6] border-t border-b border-gray-200 py-3">
        <Box className="max-w-7xl mx-auto px-4 flex items-center gap-4">
          
          {/* Кнопка Каталог */}
          <Button
            variant="contained"
            disableElevation
            className="bg-[#2563eb] hover:bg-blue-700 px-7 py-2 rounded-none normal-case shadow-none"
            startIcon={<GridView />}
          >
            <Typography className="font-bold text-sm">КАТАЛОГ</Typography>
          </Button>

          {/* Поле поиска */}
          <Box className="flex flex-1 items-center bg-white border border-gray-300 h-10">
            <InputBase
              placeholder="Поиск"
              className="px-4 flex-1 text-sm text-gray-600"
            />
            <Button 
              className="bg-[#2563eb] hover:bg-blue-700 text-white min-w-0 w-12 h-full rounded-none"
              disableElevation
            >
              <Search />
            </Button>
          </Box>

          {/* Выбор города */}
          <Box className="flex items-center gap-1 cursor-pointer ml-2 group">
            <LocationOn className="text-[#2563eb]" sx={{ fontSize: 20 }} />
            <Typography className="text-sm text-gray-700 underline decoration-dotted underline-offset-4 group-hover:text-blue-600">
              Иркутск
            </Typography>
            <KeyboardArrowDown className="text-gray-400" sx={{ fontSize: 16 }} />
          </Box>

        </Box>
      </Box>
    </header>

    </div>
    
  )
}
