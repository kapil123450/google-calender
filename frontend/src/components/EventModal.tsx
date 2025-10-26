import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  FormControlLabel,
  Switch,
  IconButton,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import {
  Close as CloseIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format } from 'date-fns';
import { Event } from '../types/Event';

interface EventModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (event: Event) => void;
  onDelete: (eventId: number) => void;
  event?: Event | null;
}

const colorOptions = [
  { value: '#4285f4', label: 'Blue' },
  { value: '#34a853', label: 'Green' },
  { value: '#fbbc04', label: 'Yellow' },
  { value: '#ff6d01', label: 'Orange' },
  { value: '#ea4335', label: 'Red' },
  { value: '#9c27b0', label: 'Purple' },
  { value: '#00bcd4', label: 'Cyan' },
  { value: '#795548', label: 'Brown' },
];

const EventModal: React.FC<EventModalProps> = ({
  open,
  onClose,
  onSave,
  onDelete,
  event,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: new Date(),
    endTime: new Date(Date.now() + 60 * 60 * 1000), // 1 hour later
    location: '',
    color: '#4285f4',
    allDay: false,
  });

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title,
        description: event.description || '',
        startTime: new Date(event.startTime),
        endTime: new Date(event.endTime),
        location: event.location || '',
        color: event.color || '#4285f4',
        allDay: event.allDay || false,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        startTime: new Date(),
        endTime: new Date(Date.now() + 60 * 60 * 1000),
        location: '',
        color: '#4285f4',
        allDay: false,
      });
    }
  }, [event, open]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (!formData.title.trim()) return;

    const eventData: Event = {
      ...(event?.id && { id: event.id }),
      title: formData.title.trim(),
      description: formData.description.trim(),
      startTime: formData.startTime.toISOString(),
      endTime: formData.endTime.toISOString(),
      location: formData.location.trim(),
      color: formData.color,
      allDay: formData.allDay,
    };

    onSave(eventData);
  };

  const handleDelete = () => {
    if (event?.id) {
      onDelete(event.id);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 }
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="h6" sx={{ fontWeight: 500 }}>
            {event ? 'Edit Event' : 'Create Event'}
          </Typography>
          <Box>
            {event && (
              <IconButton
                onClick={handleDelete}
                sx={{ color: 'error.main', mr: 1 }}
                size="small"
              >
                <DeleteIcon />
              </IconButton>
            )}
            <IconButton onClick={onClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* Title */}
          <TextField
            label="Title"
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            fullWidth
            required
            variant="outlined"
            size="small"
          />

          {/* All Day Toggle */}
          <FormControlLabel
            control={
              <Switch
                checked={formData.allDay}
                onChange={(e) => handleInputChange('allDay', e.target.checked)}
              />
            }
            label="All day"
          />

          {/* Date/Time Pickers */}
          {!formData.allDay ? (
            <Box sx={{ display: 'flex', gap: 2 }}>
              <DateTimePicker
                label="Start"
                value={formData.startTime}
                onChange={(date) => handleInputChange('startTime', date)}
                slotProps={{ textField: { size: 'small', fullWidth: true } }}
              />
              <DateTimePicker
                label="End"
                value={formData.endTime}
                onChange={(date) => handleInputChange('endTime', date)}
                slotProps={{ textField: { size: 'small', fullWidth: true } }}
              />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Start Date"
                type="date"
                value={format(formData.startTime, 'yyyy-MM-dd')}
                onChange={(e) => {
                  const date = new Date(e.target.value);
                  handleInputChange('startTime', date);
                }}
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                label="End Date"
                type="date"
                value={format(formData.endTime, 'yyyy-MM-dd')}
                onChange={(e) => {
                  const date = new Date(e.target.value);
                  handleInputChange('endTime', date);
                }}
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          )}

          {/* Location */}
          <TextField
            label="Location"
            value={formData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            fullWidth
            variant="outlined"
            size="small"
          />

          {/* Description */}
          <TextField
            label="Description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            fullWidth
            multiline
            rows={3}
            variant="outlined"
            size="small"
          />

          {/* Color */}
          <FormControl fullWidth size="small">
            <InputLabel>Color</InputLabel>
            <Select
              value={formData.color}
              onChange={(e) => handleInputChange('color', e.target.value)}
              label="Color"
            >
              {colorOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        backgroundColor: option.value,
                        borderRadius: '50%',
                      }}
                    />
                    {option.label}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, pt: 1 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          startIcon={<SaveIcon />}
          disabled={!formData.title.trim()}
          sx={{ 
            backgroundColor: '#1a73e8',
            '&:hover': { backgroundColor: '#1557b0' }
          }}
        >
          {event ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
      </Dialog>
    </LocalizationProvider>
  );
};

export default EventModal;
