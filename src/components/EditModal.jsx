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

export default function EditModal({
  openEdit,
  setOpenEdit,
  handleOpenEdit,
  nameEdit,
  setNameEdit,
  descEdit,
  setDescEdit,
  setFileEdit,
}) {
  return (
    <Dialog
      open={openEdit}
      onClose={() => setOpenEdit(false)}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: '#1E1E1E', // Тот же темный фон
          backgroundImage: 'none',
          color: 'white',
          borderRadius: 0,
          border: '1px solid #333',
          p: 2
        }
      }}
    >
      {/* Кнопка закрытия */}
      <IconButton
        onClick={() => setOpenEdit(false)}
        sx={{ position: 'absolute', right: 10, top: 10, color: 'gray' }}
      >
        <CloseIcon />
      </IconButton>

      <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>
          Edit Post
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
          
          {/* Зона загрузки с кастомной рамкой */}
          <Box sx={{ bgcolor: '#252525', p: 2, border: '1px dashed #444', textAlign: 'center' }}>
            <Uploader onChange={(e) => setFileEdit(e.target.files)} />
          </Box>

          <TextField
            fullWidth
            label="Name"
            value={nameEdit}
            onChange={(e) => setNameEdit(e.target.value)}
            variant="standard"
            InputLabelProps={{ sx: { color: 'gray', '&.Mui-focused': { color: '#F4BB44' } } }}
            InputProps={{ 
              sx: { color: 'white', '&:after': { borderBottomColor: '#F4BB44' } } 
            }}
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description"
            value={descEdit}
            onChange={(e) => setDescEdit(e.target.value)}
            variant="standard"
            InputLabelProps={{ sx: { color: 'gray', '&.Mui-focused': { color: '#F4BB44' } } }}
            InputProps={{ 
              sx: { color: 'white', '&:after': { borderBottomColor: '#F4BB44' } } 
            }}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, justifyContent: 'space-between' }}>
        <Button 
          onClick={() => setOpenEdit(false)} 
          sx={{ color: 'gray', fontSize: '12px', textTransform: 'none' }}
        >
          Discard changes
        </Button>
        <Button 
          onClick={handleOpenEdit}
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
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  )
}