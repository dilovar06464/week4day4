import React from 'react'
import { Box, Typography, Link, Divider } from '@mui/material';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import WatchLaterIcon from '@mui/icons-material/WatchLater';
import ApartmentIcon from '@mui/icons-material/Apartment';

export default function Footer() {
  return (
 <footer className="w-full bg-[#1a1d23] text-[#9ca3af] py-14 px-4 font-sans">
      <Box className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        
        {/* Первая колонка: Контакты и Соцсети */}
        <Box className="flex flex-col gap-6">
          <Box className="flex items-center gap-2">
            <Box className="w-8 h-8 bg-[#2563eb] rounded flex items-center justify-center">
              <Box className="w-4 h-4 border-2 border-white rotate-45" />
            </Box>
            <Typography className="text-white font-bold text-xl tracking-wider uppercase">
              Поставщик
            </Typography>
          </Box>

          <Box className="flex flex-col gap-1">
            <Typography className="text-white text-lg font-semibold">
              8-800-550-01-09
            </Typography>
            <Typography className="text-sm">
              postav.irk@mail.ru
            </Typography>
          </Box>

          <Box className="flex gap-3">
            <Box className="w-9 h-9 rounded-full bg-[#2563eb] text-white flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors">
              <TelegramIcon fontSize="small" />
            </Box>
            <Box className="w-9 h-9 rounded-full bg-[#2563eb] text-white flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors">
              <WhatsAppIcon fontSize="small" />
            </Box>
            <Box className="w-9 h-9 rounded-full bg-[#2563eb] text-white flex items-center justify-center cursor-pointer font-bold text-[10px] hover:bg-blue-700 transition-colors">
              VK
            </Box>
            <Box className="w-9 h-9 rounded-full bg-[#2563eb] text-white flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors">
              <InstagramIcon fontSize="small" />
            </Box>
          </Box>

          <Typography className="text-[11px] opacity-40 mt-4">
            © 2023 все права защищены
          </Typography>
        </Box>

        {/* Разделитель */}
        <Divider orientation="vertical" flexItem className="bg-gray-700 hidden md:block mx-4" />

        {/* Вторая колонка: Информация */}
        <Box className="flex flex-col gap-4">
          <Typography className="text-white font-bold text-sm mb-2">
            Информация
          </Typography>
          <Link href="#" className="text-inherit no-underline text-sm hover:text-white transition-colors">
            Оплата
          </Link>
          <Link href="#" className="text-inherit no-underline text-sm hover:text-white transition-colors">
            Доставка
          </Link>
          <Link href="#" className="text-inherit no-underline text-sm hover:text-white transition-colors">
            Политика обработки персональных данных
          </Link>
          <Link href="#" className="text-inherit no-underline text-sm hover:text-white transition-colors">
            Согласие на обработку персональных данных
          </Link>
        </Box>

        {/* Третья колонка: Офис */}
        <Box className="flex flex-col gap-5">
          <Typography className="text-white font-bold text-sm mb-2">
            Центральный офис и склад
          </Typography>

          <Box className="flex items-start gap-3">
            <LocationOnIcon className="text-[#2563eb]" sx={{ fontSize: 20 }} />
            <Typography className="text-sm leading-tight">
              г. Иркутск ул. Ракитная стр 4 корп 11
            </Typography>
          </Box>

          <Box className="flex items-center gap-3">
            <LocalPhoneIcon className="text-[#2563eb]" sx={{ fontSize: 20 }} />
            <Typography className="text-sm">
              8-800-550-01-09
            </Typography>
          </Box>

          <Box className="flex items-start gap-3">
            <WatchLaterIcon className="text-[#2563eb]" sx={{ fontSize: 20 }} />
            <Typography className="text-sm leading-tight">
              Режим работы: Пн-Пт с 9:00 до 18:00, Сб с 9:00 до 14:00
            </Typography>
          </Box>

          <Box className="flex items-center gap-3 cursor-pointer group">
            <ApartmentIcon className="text-[#2563eb]" sx={{ fontSize: 20 }} />
            <Typography className="text-sm group-hover:text-white transition-colors">
              Региональные склады
            </Typography>
          </Box>
        </Box>

      </Box>
    </footer>
  )
}
