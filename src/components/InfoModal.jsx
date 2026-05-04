import { Box, Typography, Dialog, Avatar, Button } from '@mui/material'
import React from 'react'
import { IMAGE_URL } from './Config'

export default function InfoModal({ openInfo, setOpenInfo, user }) {
    
  return (
    <div>
              <Dialog
  open={openInfo}
  onClose={() => setOpenInfo(false)}
  maxWidth="sm"
  fullWidth
  PaperProps={{
    sx: {
      bgcolor: '#1A1A1A',
      color: 'white',
      borderRadius: 0,
      border: '1px solid #333',
      backgroundImage: 'none',
      position: 'relative',
      overflow: 'visible' // Чтобы элементы могли слегка выходить за границы, если нужно
    }
  }}
>
  {/* Декоративная золотая полоска сверху */}
  <Box sx={{ height: '4px', bgcolor: '#F4BB44', width: '100%' }} />

  <Box sx={{ p: { xs: 3, md: 5 } }}>
    <Box sx={{ 
      display: 'flex', 
      flexDirection: { xs: 'column', sm: 'row' }, 
      gap: 4, 
      alignItems: { xs: 'center', sm: 'flex-start' } 
    }}>
      
      {/* Контейнер для фото с эффектом рамки */}
      <Box sx={{ position: 'relative' }}>
        <Box
          component="img"
          src={`${IMAGE_URL}${user.images?.[0]?.imageName}`}
          sx={{
            width: 160,
            height: 200,
            objectFit: 'cover',
            border: '1px solid #333',
            boxShadow: '10px 10px 0px #F4BB44', // Геометрическая тень в стиле дизайна
          }}
        />
      </Box>

      {/* Контентная часть */}
      <Box sx={{ flex: 1 }}>
        <Typography 
          variant="overline" 
          sx={{ color: '#F4BB44', fontWeight: 'bold', letterSpacing: 2 }}
        >
          Project Details
        </Typography>
        
        <Typography 
          variant="h3" 
          sx={{ 
            fontWeight: 800, 
            mt: 1, 
            mb: 2, 
            fontSize: { xs: '1.5rem', md: '2.1rem' },
            textTransform: 'uppercase'
          }}
        >
          {user.name}
        </Typography>

        <Box sx={{ 
          height: '2px', 
          width: '50px', 
          bgcolor: '#333', 
          mb: 3 
        }} />

        <Typography 
          variant="body1" 
          sx={{ 
            color: '#aaa', 
            lineHeight: 1.8, 
            fontSize: '0.95rem',
            fontStyle: 'italic' 
          }}
        >
          {user.description || "No description provided for this project."}
        </Typography>

        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
          <Button 
            onClick={() => setOpenInfo(false)}
            sx={{ 
              color: 'white', 
              fontSize: '12px', 
              fontWeight: 'bold',
              letterSpacing: 1,
              '&:hover': { color: '#F4BB44' } 
            }}
          >
            CLOSE [ESC]
          </Button>
        </Box>
      </Box>
    </Box>
  </Box>
</Dialog>
    </div>
  )
}
