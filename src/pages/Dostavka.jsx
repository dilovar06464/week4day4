import React from 'react'
import { Box, Typography, Divider, Container, Button } from '@mui/material';

export default function Dostavka() {
  return (
    <Box sx={{ bgcolor: '#fff', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
 
        {/* Breadcrumb */}
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 3 }}>
          <Typography sx={{ fontSize: 13, color: '#555' }}>Главная</Typography>
          <Typography sx={{ fontSize: 13, color: '#555' }}>■</Typography>
          <Typography sx={{ fontSize: 13, color: '#555' }}>Доставка</Typography>
        </Box>
 
        {/* Title + Tabs */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 400, fontSize: 32, color: '#1a1a1a' }}>
            Доставка
          </Typography>
          <Box sx={{ display: 'flex', border: '1px solid #d1d5db' }}>
            <Button
              disableElevation
              sx={{
                borderRadius: 0,
                px: 3,
                py: 1,
                fontSize: 13,
                fontWeight: 400,
                color: '#1a1a1a',
                bgcolor: '#fff',
                border: '1px solid #2563eb',
                '&:hover': { bgcolor: '#eff6ff' },
              }}
            >
              Правила доставки
            </Button>
            <Button
              disableElevation
              sx={{
                borderRadius: 0,
                px: 3,
                py: 1,
                fontSize: 13,
                fontWeight: 400,
                color: '#555',
                bgcolor: '#fff',
                border: 'none',
                '&:hover': { bgcolor: '#f9fafb' },
              }}
            >
              Стоимость услуг
            </Button>
          </Box>
        </Box>
 
        <Divider sx={{ mb: 4 }} />
 
        {/* Two-column layout */}
        <Box sx={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
 
          {/* ── Левая колонка ── */}
          <Box sx={{ flex: 1 }}>
 
            {/* Правила доставки */}
            <Typography sx={{ fontWeight: 700, fontSize: 15, color: '#1a1a1a', mb: 1.5 }}>
              Правила доставки
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 1.5 }}>
              Доставка производится транспортом компании. Водитель не разгружает ТС (если это необходимо —
              договариваетесь о платной разгрузке с водителем). Мы не сможем доставить заказ в случае если проезд к
              месту разгрузки недоступен из-за сложных погодных условий.
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 1.5 }}>
              Если к месту разгрузки невозможно подъехать — остановимся как можно ближе, без нарушений ПДД и
              повреждений транспорта. Водитель службы доставки припаркуется так, чтобы выгрузить товары безопасно,
              не создавая опасность пешеходам и другим автомобилям.
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 3 }}>
              После получения и проверки заказа внимательно ознакомьтесь с документами и подпишите их.
              Внимание! После подписания акта приёма-передачи претензии по количеству, а также качеству полученного
              товара не принимаются
            </Typography>
 
            {/* Для оформления */}
            <Typography sx={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a', mb: 1.5 }}>
              Для оформления услуги доставки необходимо предоставить следующие данные:
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 2 }}>
              — контактное лицо;
            </Typography>
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 2 }}>
              — номер телефона контактного лица;
            </Typography>
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 2, mb: 3 }}>
              — адрес доставки.
            </Typography>
 
            {/* Самовывоз */}
            <Typography sx={{ fontWeight: 700, fontSize: 15, color: '#1a1a1a', mb: 1.5 }}>
              Самовывоз
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 1.5 }}>
              Если Вы хотите самостоятельно забрать товар, то ждем Вас по адресу: г.Иркутск, ул.
              Ракитная стр.4 корп.11
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7 }}>
              При самовывозе — необходимо уточнить время работы склада и наличие товара на складе
              по : +7(3952)648-139.
            </Typography>
 
          </Box>
 
          {/* ── Правая колонка ── */}
          <Box sx={{ flex: 1 }}>
 
            {/* Доставка по Иркутску */}
            <Typography sx={{ fontWeight: 700, fontSize: 15, color: '#1a1a1a', mb: 1.5 }}>
              Доставка по г. Иркутску, в г. Ангарск, в г. Шелехов
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 1.5 }}>
              Стоимость доставки стройматериалов рассчитывается сотрудником компании индивидуально. Услуга
              доставки стройматериалов выполняется в день оформления заказа или в другой день, по согласованию с
              клиентом компании.
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 0.5 }}>
              Расписание работы службы доставки:
            </Typography>
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7 }}>
              в будние дни с 09:00 до 18:00,
            </Typography>
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7 }}>
              в субботу с 09:00 до 14:00.
            </Typography>
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 1.5 }}>
              Воскресенье — выходной день
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 3 }}>
              Время осуществления доставки с клиентом согласовывается заранее.
            </Typography>
 
            {/* Доставка в другие регионы */}
            <Typography sx={{ fontWeight: 700, fontSize: 15, color: '#1a1a1a', mb: 1.5 }}>
              Доставка в другие регионы РФ
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 1.5 }}>
              Доставка в другие регионы осуществляется любыми транспортными компаниями по согласованию с клиентом
              компании.
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 1.5 }}>
              Доставка в терминалы транспортных компаний в пределах г. Иркутска — от 900 руб.
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 1.5 }}>
              Доставка возможна в города и отдалённые населённые пункты Иркутской области, Красноярского края,
              Республики Бурятии, Республики Саха (Якутии), Хабаровского края, Дальнего Востока, а также другие
              регионы РФ.
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7, mb: 1.5 }}>
              Стоимость доставки в другие регионы России рассчитывается по тарифам ТК. Зависит способа доставки,
              веса, объема доставляемого груза.
            </Typography>
 
            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.7 }}>
              Возможна загрузка полной машины (FTL) «под клиента» в любом направлении, стоимость определяется
              индивидуально.
            </Typography>
 
          </Box>
 
        </Box>
 
      </Container>
    </Box>
  )
}
