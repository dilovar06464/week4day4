import React from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Box,
  IconButton,
  Typography
} from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import Uploader from '../components/Uploader';

export default function AddModal({
  open, setOpen, addUser,
  name, setName, desc, setDesc, setFile
}) {

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: '#1E1E1E', // Темный фон
          backgroundImage: 'none',
          color: 'white',
          borderRadius: 0, // Квадратные углы как в дизайне
          border: '1px solid #333',
          p: 2
        }
      }}
    >
      {/* Кнопка закрытия */}
      <IconButton
        onClick={() => setOpen(false)}
        sx={{ position: 'absolute', right: 10, top: 10, color: 'gray' }}
      >
        <CloseIcon />
      </IconButton>

      <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', letterSpacing: '1px' }}>
          ADD NEW POST
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
          
          {/* Загрузчик */}
          <Box sx={{ bgcolor: '#252525', p: 2, border: '1px dashed #444' }}>
            <Uploader onChange={(e) => setFile(e.target.files[0])} />
          </Box>

          <TextField
            fullWidth
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            variant="standard" // Лаконичный стиль
            InputLabelProps={{ sx: { color: 'gray', '&.Mui-focused': { color: '#F4BB44' } } }}
            InputProps={{ sx: { color: 'white', '&:after': { borderBottomColor: '#F4BB44' } } }}
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            variant="standard"
            InputLabelProps={{ sx: { color: 'gray', '&.Mui-focused': { color: '#F4BB44' } } }}
            InputProps={{ sx: { color: 'white', '&:after': { borderBottomColor: '#F4BB44' } } }}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, justifyContent: 'space-between' }}>
        <Button 
          onClick={() => setOpen(false)} 
          sx={{ color: 'gray', fontSize: '12px' }}
        >
          Cancel
        </Button>
        <Button 
          onClick={addUser}
          variant="contained"
          sx={{ 
            bgcolor: '#F4BB44', 
            color: 'black', 
            fontWeight: 'bold',
            borderRadius: 0,
            px: 4,
            '&:hover': { bgcolor: '#e0a930' }
          }}
        >
          Publish
        </Button>
      </DialogActions>
    </Dialog>
  )
}