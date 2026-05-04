import React from 'react'
import { Box, Typography, Button, Card, CardContent, IconButton, Container, Divider } from '@mui/material';
import { ShoppingCart, ChevronLeft, ChevronRight, Add, Remove } from '@mui/icons-material';
import img1 from '../assets/Images/йййй 1.png'
import frame1 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1.png'
import frame2 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (1).png'
import frame3 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (2).png'
import frame4 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (3).png'
import frame5 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (4).png'
import frame6 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (5).png'
import frame7 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (6).png'
import frame8 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (7).png'
import frame9 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (8).png'
import frame10 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (9).png'
import frame11 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (10).png'
import frame12 from '../assets/Images/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (11).png'
 
// ─── Переиспользуемая карточка товара ────────────────────────────────────────
function ProductCard({ image, badge, name, price, unit = '/шт.' }) {
  return (
    <Card className="flex-1 rounded-none shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative overflow-visible group bg-white">
      {badge && (
        <Box className="absolute top-0 left-0 text-white text-[11px] font-bold px-2 py-1 z-10 uppercase tracking-wider"
          style={{ backgroundColor: badge === '-20%' ? '#ef4444' : '#ef4444' }}>
          {badge}
        </Box>
      )}
      <Box className="p-6 relative flex justify-center bg-white h-56 items-center">
        <img
          src={image}
          alt={name}
          className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </Box>
      <CardContent className="p-5 bg-white text-center">
        <Box className="w-10 h-0.5 bg-blue-500 mx-auto mb-4" />
        <Typography className="text-[13px] text-gray-700 font-medium leading-tight mb-4 min-h-[40px]">
          {name}
        </Typography>
        <Typography className="text-2xl font-black text-blue-600 mb-5">
          {price}<span className="text-sm font-normal text-gray-400 ml-1">{unit}</span>
        </Typography>
        <Box className="flex items-center gap-2 mt-[20px]">
          <Box className="flex items-center border border-gray-200 h-10 rounded-sm overflow-hidden">
            <IconButton size="small" className="rounded-none px-2 text-gray-400 hover:text-blue-500">
              <Remove fontSize="small" />
            </IconButton>
            <Typography className="w-10 text-sm font-bold text-gray-800 border-x border-gray-100 flex justify-center">1</Typography>
            <IconButton size="small" className="rounded-none px-2 text-gray-400 hover:text-blue-500">
              <Add fontSize="small" />
            </IconButton>
          </Box>
          <Button variant="contained" className="bg-[#2563eb] min-w-0 w-9 h-9 rounded-none shadow-none p-0 flex items-center justify-center">
            <ShoppingCart sx={{ fontSize: 18 }} />
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
 
// ─── Переиспользуемая секция ──────────────────────────────────────────────────
function ProductSection({ title, products }) {
  return (
    <Box className="bg-white py-10 px-4 font-sans max-w-7xl mx-auto relative">
 
      {/* Заголовок и кнопка */}
      <Box className="flex justify-between items-center mb-8">
        <Typography variant="h4" className="text-gray-800 font-medium">
          {title}
        </Typography>
        <Button
          variant="contained"
          disableElevation
          className="bg-[#2563eb] hover:bg-blue-700 rounded-none px-8 py-2.5 text-xs font-bold tracking-wider"
        >
          СМОТРЕТЬ ВСЕ
        </Button>
      </Box>
 
      {/* Слайдер */}
      <Box className="max-w-7xl mx-auto py-12 px-12 bg-gray-50">
        <Box className="flex items-center gap-6 relative">
 
          {/* Кнопка влево */}
          <IconButton className="absolute -left-14 top-1/2 -translate-y-1/2 bg-white border border-gray-200 shadow-sm hover:bg-blue-500 hover:text-white transition-all z-20 w-11 h-11 rounded-none">
            <ChevronLeft />
          </IconButton>
 
          {products.map((product, idx) => (
            <ProductCard key={idx} {...product} />
          ))}
 
          {/* Кнопка вправо */}
          <IconButton className="absolute -right-14 top-1/2 -translate-y-1/2 bg-white border border-gray-200 shadow-sm hover:bg-blue-500 hover:text-white transition-all z-20 w-11 h-11 rounded-none">
            <ChevronRight />
          </IconButton>
 
        </Box>
      </Box>
    </Box>
  );
}
 
// ─── Главный компонент ────────────────────────────────────────────────────────
export default function Home() {
 
  const insulation = [
    { image: frame1, badge: '-20%', name: 'Пеноплэкс Комфорт 1185х585х20мм\n20 плит в упаковке (0.278 м³)', price: '2 491 ₽' },
    { image: frame2, name: 'Минеральная вата Технониколь\nРоклайт 1200х600х50мм', price: '3 200 ₽' },
    { image: frame3, name: 'Трубная изоляция Энергофлекс\nSuper 22/9 мм (2 метра)', price: '1 345 ₽' },
    { image: frame4, name: 'Цилиндры базальтовые кашированные\n57/40 мм фольгированные', price: '2 600 ₽' },
  ];
 
  const blocks = [
    { image: frame5, name: 'Газобетонный блок перегородочный\n600х250х100 мм (D500)', price: '3 200 ₽' },
    { image: frame6, name: 'Блок строительный пескобетонный\n390х190х188 мм (4-х пустотный)', price: '1 345 ₽' },
    { image: frame7, badge: 'АКЦИЯ', name: 'Кирпич рядовой полнотелый\nМ-150 красный одинарный', price: '2 491 ₽' },
    { image: frame8, name: 'Керамзитобетонный блок перегородочный\n390х90х188 мм', price: '2 600 ₽' },
  ];
 
  const sheets = [
    { image: frame9, name: 'Фанера березовая ФК сорт 4/4\n1525х1525х10 мм', price: '3 200 ₽' },
    { image: frame10, name: 'ДСП шлифованная П-А сорт 1\n3500х1750х16 мм', price: '1 345 ₽' },
    { image: frame11, badge: 'АКЦИЯ', name: 'Плита OSB-3 Калевала\n2500х1250х9 мм', price: '2 491 ₽' },
    { image: frame12, name: 'Гипсокартон Кнауф стандартный\n2500х1200х12.5 мм', price: '890 ₽' },
  ];
 
  return (
    <div>
      {/* ── Hero Banner ── */}
      <Box
        className="relative w-full min-h-[450px] flex items-center overflow-hidden"
        sx={{
          background: 'linear-gradient(to right, #24272b 40%, rgba(36, 39, 43, 0.8) 100%)',
          backgroundSize: 'cover',
          backgroundColor: '#24272b'
        }}
      >
        <Container maxWidth="lg">
          <Box className="flex flex-col md:flex-row items-center justify-between py-12">
 
            <Box className="flex-1 flex flex-col items-start gap-4 text-white z-10">
              <Typography variant="h4" className="font-medium tracking-tight text-3xl md:text-4xl">
                Новинка в России
              </Typography>
              <Typography variant="h6" className="font-light text-gray-300 leading-tight max-w-[320px]">
                Север — теплоизоляция <br /> для сурового климата
              </Typography>
              <Box className="flex items-baseline gap-2 mt-4">
                <Typography className="text-xl font-light">от</Typography>
                <Typography className="text-5xl md:text-6xl font-bold">850 ₽</Typography>
                <Typography className="text-3xl font-medium">за 3м²</Typography>
              </Box>
              <Button
                variant="contained"
                disableElevation
                className="bg-[#2e82e5] hover:bg-blue-700 text-white rounded-none px-10 py-3 mt-6 font-bold text-xs tracking-widest transition-colors"
              >
                ПОДРОБНЕЕ
              </Button>
            </Box>
 
            <Box className="flex-1 flex justify-center md:justify-end mt-10 md:mt-0">
              <Box
                component="img"
                src={img1}
                alt="Утеплитель Север"
                className="w-full max-w-[480px] drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] transform hover:scale-105 transition-transform duration-500"
              />
            </Box>
 
          </Box>
        </Container>
        <Box className="absolute inset-0 bg-black/40 -z-10" />
      </Box>
 
      {/* ── Секции товаров ── */}
      <ProductSection title="Теплоизоляция" products={insulation} />
      <ProductSection title="Строительные блоки" products={blocks} />
      <ProductSection title="Листовые материалы" products={sheets} />
 
      {/* ── Кнопка «Показать ещё» ── */}
      <Box className="flex justify-center py-12 bg-white">
        <Button
          variant="contained"
          disableElevation
          className="bg-[#2563eb] hover:bg-blue-700 px-16 py-3 rounded-none text-sm font-bold"
        >
          ПОКАЗАТЬ ЕЩЕ
        </Button>
      </Box>
    </div>
  );
}