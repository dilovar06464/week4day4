import { Button, Card, CardContent, Typography, Box, Stack } from '@mui/material'
import React from 'react'
import { IMAGE_URL } from './Config'
import { Link } from 'react-router'
// import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
// import EditIcon from '@mui/icons-material/Edit';
// import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

export default function Item(props) {
    let {item, onDelete, onEdit, onInfo}=props
  return (
     <Card
      sx={{
        width: 350, // Ширина как в твоем первом макете
        bgcolor: 'white', // Темный фон карточки
        color: 'black',
        borderRadius: 0, // Квадратные формы в стиле твоего дизайна
        border: '1px solid #333',
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: '#F4BB44',
          transform: 'translateY(-5px)',
        },
      }}
    >
      {/* Изображение вместо Аватара для стиля Блога */}
      <Box
        component="img"
        sx={{
          width: '100%',
          height: 200,
          objectFit: 'cover',
          filter: 'grayscale(20%)',
          borderBottom: '1px solid #333'
        }}
        src={`${IMAGE_URL}${item.images?.[0]?.imageName}`}
        alt={item.name}
      />

      <CardContent sx={{ p: 3 }}>
        {/* Статус в углу */}
        <Typography 
          sx={{ 
            fontSize: 10, 
            textTransform: 'uppercase', 
            color: item.isCompleted ? '#4caf50' : '#F4BB44',
            fontWeight: 'bold',
            mb: 1 
          }}
        >
          {item.isCompleted ? "● Completed" : "● In Progress"}
        </Typography>

        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, height: '30px', overflow: 'hidden' }}>
          {item.name}
        </Typography>

        <Typography sx={{ fontSize: 13, color: '#aaa', mb: 3, height: '40px', overflow: 'hidden' }}>
          {item.description}
        </Typography>

        {/* Группа кнопок */}
        <Stack direction="row" spacing={1} sx={{ borderTop: '1px solid #333', pt: 2 }}>
         <Link to={`/details/${item.id}`} target="_blank" rel="noopener noreferrer"> 
  <Button variant="text" size="small" sx={{ color: '#aaa', '&:hover': { color: '#fff' } }}>
    Info
  </Button>
</Link>
          
          <Button
            onClick={onEdit}
            variant="text"
            size="small"
            // startIcon={<EditIcon />}
            sx={{ color: '#F4BB44', '&:hover': { opacity: 0.7 } }}
          >
            Edit
          </Button>

          <Button
            onClick={onDelete}
            variant="text"
            size="small"
            // startIcon={<DeleteOutlineIcon />}
            sx={{ color: '#ff4d4d', ml: 'auto !important' }}
          >
            Delete
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}
