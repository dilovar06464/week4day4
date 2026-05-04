import React from 'react'
import { Box, Typography, Divider, Container } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export default function Kontakti() {
  return (
   <Box sx={{ bgcolor: '#fff', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
 
        {/* Breadcrumb */}
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 3 }}>
          <Typography sx={{ fontSize: 13, color: '#555', cursor: 'pointer', '&:hover': { color: '#2563eb' } }}>
            Главная
          </Typography>
          <Typography sx={{ fontSize: 13, color: '#555' }}>■</Typography>
          <Typography sx={{ fontSize: 13, color: '#555' }}>Контакты</Typography>
        </Box>
 
        {/* Page Title */}
        <Typography variant="h4" sx={{ fontWeight: 400, fontSize: 32, color: '#1a1a1a', mb: 4 }}>
          Контакты
        </Typography>
 
        <Divider sx={{ mb: 4 }} />
 
        {/* ── Секция 1: Центральный офис ── */}
        <Box sx={{ display: 'flex', gap: 4, alignItems: 'flex-start', mb: 5 }}>
 
          {/* Левая колонка — контактная информация */}
          <Box sx={{ minWidth: 280, flex: '0 0 280px' }}>
            <Typography sx={{ fontWeight: 700, fontSize: 16, color: '#1a1a1a', mb: 2.5 }}>
              Центральный офис и склад
            </Typography>
 
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <PhoneIcon sx={{ fontSize: 18, color: '#2563eb' }} />
              <Typography sx={{ fontSize: 14, color: '#333' }}>+7 (3952) 648-139</Typography>
            </Box>
 
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <EmailIcon sx={{ fontSize: 18, color: '#2563eb' }} />
              <Typography sx={{ fontSize: 14, color: '#333' }}>postav.irk@mail.ru</Typography>
            </Box>
 
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <WhatsAppIcon sx={{ fontSize: 18, color: '#2563eb' }} />
              <Typography sx={{ fontSize: 14, color: '#333' }}>+7(924) 626-33-40</Typography>
            </Box>
 
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <LocationOnIcon sx={{ fontSize: 18, color: '#2563eb' }} />
              <Typography sx={{ fontSize: 14, color: '#333' }}>г. Иркутск ул. Ранитная стр 4 корп 11</Typography>
            </Box>
 
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <AccessTimeIcon sx={{ fontSize: 18, color: '#2563eb' }} />
              <Typography sx={{ fontSize: 14, color: '#333' }}>Пн-Пт с 9:00 до 18:00, сб с 09:00 до 14:00</Typography>
            </Box>
          </Box>
 
          {/* Правая колонка — карта */}
          <Box sx={{ flex: 1, height: 240, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
            <iframe
              title="map1"
              src="https://yandex.ru/map-widget/v1/?ll=104.296%2C52.283&z=15&pt=104.296,52.283,pm2blm"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ display: 'block' }}
            />
          </Box>
 
        </Box>
 
        <Divider sx={{ mb: 4 }} />
 
        {/* ── Секция 2: Офис на Трактовой ── */}
        <Box sx={{ display: 'flex', gap: 4, alignItems: 'flex-start', mb: 5 }}>
 
          {/* Левая колонка */}
          <Box sx={{ minWidth: 280, flex: '0 0 280px' }}>
            <Typography sx={{ fontWeight: 700, fontSize: 16, color: '#1a1a1a', mb: 2.5 }}>
              Офис и склад на Трактовой
            </Typography>
 
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <PhoneIcon sx={{ fontSize: 18, color: '#2563eb' }} />
              <Typography sx={{ fontSize: 14, color: '#333' }}>+7 (3952) 648-989</Typography>
            </Box>
 
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <EmailIcon sx={{ fontSize: 18, color: '#2563eb' }} />
              <Typography sx={{ fontSize: 14, color: '#333' }}>post5447374@gmail.com</Typography>
            </Box>
 
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <LocationOnIcon sx={{ fontSize: 18, color: '#2563eb' }} />
              <Typography sx={{ fontSize: 14, color: '#333' }}>Адрес: г. Иркутск ул. Трактовая 7/7</Typography>
            </Box>
 
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <AccessTimeIcon sx={{ fontSize: 18, color: '#2563eb' }} />
              <Typography sx={{ fontSize: 14, color: '#333' }}>Пн-Пт с 9:00 до 18:00, сб с 09:00 до 14:00</Typography>
            </Box>
          </Box>
 
          {/* Правая колонка — карта */}
          <Box sx={{ flex: 1, height: 240, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
            <iframe
              title="map2"
              src="https://yandex.ru/map-widget/v1/?ll=104.240%2C52.310&z=15&pt=104.240,52.310,pm2blm"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ display: 'block' }}
            />
          </Box>
 
        </Box>
 
        <Divider />
 
      </Container>
    </Box>
  )
}
