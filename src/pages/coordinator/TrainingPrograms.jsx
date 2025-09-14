import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Card, CardContent, Grid, Button,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, IconButton, List, ListItem, ListItemText,
  Snackbar, Alert
} from '@mui/material';
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
  People as PeopleIcon, Schedule as ScheduleIcon, School as SchoolIcon
} from '@mui/icons-material';
import trainingService from '../../api/trainingService';

const TrainingPrograms = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [dialogMode, setDialogMode] = useState('add'); // 'add' | 'edit'
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    maxParticipants: '',
    startDate: '',
    endDate: '',
    modules: []
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    loadPrograms();
  }, []);

  const loadPrograms = async () => {
    try {
      setLoading(true);
      const response = await trainingService.getAllPrograms();
      setPrograms(response.data);
    } catch (error) {
      handleApiError(error, 'Error loading programs');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (mode, program = null) => {
    setDialogMode(mode);
    if (mode === 'edit' && program) {
      setSelectedProgram(program);
      setFormData({
        title: program.title,
        description: program.description,
        duration: program.duration,
        maxParticipants: program.maxParticipants?.toString() || '',
        startDate: program.startDate,
        endDate: program.endDate,
        modules: program.modules || []
      });
    } else {
      setSelectedProgram(null);
      setFormData({
        title: '',
        description: '',
        duration: '',
        maxParticipants: '',
        startDate: '',
        endDate: '',
        modules: []
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedProgram(null);
  };

  // === Module input handlers ===
  const handleAddModule = () => {
    setFormData({
      ...formData,
      modules: [...formData.modules, { title: '', duration: '', topics: [] }]
    });
  };

  const handleRemoveModule = (index) => {
    const modules = [...formData.modules];
    modules.splice(index, 1);
    setFormData({ ...formData, modules });
  };

  const handleModuleChange = (index, field, value) => {
    const modules = [...formData.modules];
    modules[index][field] = value;
    setFormData({ ...formData, modules });
  };

  const handleAddTopic = (moduleIndex) => {
    const modules = [...formData.modules];
    modules[moduleIndex].topics.push('');
    setFormData({ ...formData, modules });
  };

  const handleTopicChange = (moduleIndex, topicIndex, value) => {
    const modules = [...formData.modules];
    modules[moduleIndex].topics[topicIndex] = value;
    setFormData({ ...formData, modules });
  };

  const handleRemoveTopic = (moduleIndex, topicIndex) => {
    const modules = [...formData.modules];
    modules[moduleIndex].topics.splice(topicIndex, 1);
    setFormData({ ...formData, modules });
  };

  // === Submit ===
  const handleSubmit = async () => {
    try {
      const programData = {
        ...formData,
        maxParticipants: parseInt(formData.maxParticipants) || 0,
        coordinatorId: 5, // TODO: lấy từ user login
        mentors: []       // để đơn giản
      };

      if (dialogMode === 'add') {
        await trainingService.createProgram(programData);
        showSnackbar('Program created successfully', 'success');
      } else {
        await trainingService.updateProgram(selectedProgram.id, programData);
        showSnackbar('Program updated successfully', 'success');
      }

      handleCloseDialog();
      loadPrograms();
    } catch (error) {
      handleApiError(error, 'Error saving program');
    }
  };

  const handleDeleteProgram = async (id) => {
    if (window.confirm('Are you sure you want to delete this program?')) {
      try {
        await trainingService.deleteProgram(id);
        showSnackbar('Program deleted successfully', 'success');
        loadPrograms();
      } catch (error) {
        handleApiError(error, 'Error deleting program');
      }
    }
  };

  const handleViewModules = (program) => {
    alert(
      `Modules for ${program.title}:\n${program.modules
        .map((m) => `- ${m.title} (${m.duration})`)
        .join('\n')}`
    );
  };

  const handleManageParticipants = (program) => {
    alert(
      `Managing participants for ${program.title}\nCurrent: ${program.currentParticipants}/${program.maxParticipants}`
    );
  };

  const getEnrollmentPercentage = (current, max) => {
    if (!max || max === 0) return 0;
    return Math.round((current / max) * 100);
  };

  const showSnackbar = (message, severity) => setSnackbar({ open: true, message, severity });
  const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

  const handleApiError = (error, fallbackMsg) => {
    if (error.response) {
      console.error('❌ API Error:', error.response.data);
      showSnackbar(`${fallbackMsg}: ${error.response.status} - ${JSON.stringify(error.response.data)}`, 'error');
    } else {
      console.error('❌ Error:', error.message);
      showSnackbar(`${fallbackMsg}: ${error.message}`, 'error');
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography>Loading training programs...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Chương trình đào tạo</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenDialog('add')}>
          Thêm chương trình đào tạo
        </Button>
      </Box>

      <Grid container spacing={3}>
        {programs.map((program) => (
          <Grid item xs={12} md={6} key={program.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6">{program.title}</Typography>
                  <Box>
                    <IconButton size="small" onClick={() => handleOpenDialog('edit', program)}><EditIcon /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDeleteProgram(program.id)}><DeleteIcon /></IconButton>
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" paragraph>{program.description}</Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <ScheduleIcon sx={{ mr: 1, fontSize: 16 }} />
                  <Typography variant="body2">
                    {program.duration} • {program.startDate} - {program.endDate}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PeopleIcon sx={{ mr: 1, fontSize: 16 }} />
                  <Typography variant="body2">
                    {program.currentParticipants}/{program.maxParticipants} participants (
                    {getEnrollmentPercentage(program.currentParticipants, program.maxParticipants)}%)
                  </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Modules ({program.modules.length}):
                  </Typography>
                  <List dense>
                    {program.modules.slice(0, 3).map((m, i) => (
                      <ListItem key={i} sx={{ py: 0 }}>
                        <ListItemText primary={m.title} secondary={`${m.duration} • ${m.topics.length} topics`} />
                      </ListItem>
                    ))}
                    {program.modules.length > 3 && (
                      <ListItem sx={{ py: 0 }}>
                        <ListItemText primary={`+${program.modules.length - 3} more modules`} sx={{ fontStyle: 'italic' }} />
                      </ListItem>
                    )}
                  </List>
                </Box>

                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button variant="outlined" size="small" startIcon={<SchoolIcon />} onClick={() => handleViewModules(program)}>Xem modules</Button>
                  <Button variant="outlined" size="small" startIcon={<PeopleIcon />} onClick={() => handleManageParticipants(program)}>Quản lý tham gia</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>{dialogMode === 'add' ? 'Add New Training Program' : 'Edit Training Program'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField fullWidth label="Program Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Description" multiline rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth label="Duration" value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} placeholder="e.g., 8 weeks" />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth label="Max Participants" type="number" value={formData.maxParticipants} onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth label="Start Date" type="date" InputLabelProps={{ shrink: true }} value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth label="End Date" type="date" InputLabelProps={{ shrink: true }} value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} />
            </Grid>
          </Grid>

          {/* Nhập Modules */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">Modules</Typography>
            {formData.modules.map((m, idx) => (
              <Box key={idx} sx={{ border: '1px solid #ddd', p: 2, borderRadius: 1, mt: 2 }}>
                <TextField fullWidth label="Module Title" value={m.title} onChange={(e) => handleModuleChange(idx, 'title', e.target.value)} />
                <TextField fullWidth sx={{ mt: 1 }} label="Duration" value={m.duration} onChange={(e) => handleModuleChange(idx, 'duration', e.target.value)} />

                <Typography variant="subtitle2" sx={{ mt: 1 }}>Topics</Typography>
                {m.topics.map((t, tIdx) => (
                  <Box key={tIdx} sx={{ display: 'flex', gap: 1, mt: 1 }}>
                    <TextField fullWidth value={t} onChange={(e) => handleTopicChange(idx, tIdx, e.target.value)} />
                    <Button color="error" onClick={() => handleRemoveTopic(idx, tIdx)}>X</Button>
                  </Box>
                ))}
                <Button size="small" sx={{ mt: 1 }} onClick={() => handleAddTopic(idx)}>+ Add Topic</Button>
                <Button size="small" color="error" sx={{ mt: 1, ml: 2 }} onClick={() => handleRemoveModule(idx)}>Remove Module</Button>
              </Box>
            ))}
            <Button sx={{ mt: 2 }} onClick={handleAddModule}>+ Add Module</Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Huỷ</Button>
          <Button onClick={handleSubmit} variant="contained">{dialogMode === 'add' ? 'Create Program' : 'Update Program'}</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default TrainingPrograms;
