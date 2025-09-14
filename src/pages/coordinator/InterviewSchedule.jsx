import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Paper, Grid, Tabs, Tab, Card, CardContent,
  Chip, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, FormControl, InputLabel, Select, MenuItem,
  Avatar, Alert, Snackbar
} from '@mui/material';
import {
  CalendarMonth, Person,
  Add, Edit, Delete, VideoCall
} from '@mui/icons-material';
import Calendar from '../../components/common/Calendar';
import interviewService from '../../api/interviewService';

const InterviewSchedule = () => {
  const [tabValue, setTabValue] = useState(0);
  const [interviews, setInterviews] = useState([]);
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [dialogMode, setDialogMode] = useState('create');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // formData chuẩn cho FE
  const [formData, setFormData] = useState({
    candidateName: '',
    candidateEmail: '',
    position: '',
    department: '',
    interviewType: 'Technical',
    scheduledDate: '',
    scheduledTime: '',
    duration: 60,
    location: '',
    notes: ''
  });

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const res = await interviewService.getAll();

        // Map BE → FE
        const mapped = res.data.map(i => ({
          id: i.id,
          candidateName: i.candidateName,
          candidateEmail: i.candidateEmail,
          position: i.jobPosition,
          department: i.department,
          interviewType: i.interviewType,
          scheduledDate: i.interviewDate,
          scheduledTime: i.interviewTime,
          duration: i.durationMinutes,
          location: i.location,
          notes: i.notes,
          status: i.status || 'scheduled'
        }));

        setInterviews(mapped);

        // Convert sang calendar events
        const events = mapped.map(interview => ({
          id: interview.id,
          title: `${interview.candidateName} - ${interview.position}`,
          date: interview.scheduledDate,
          time: interview.scheduledTime,
          duration: interview.duration,
          type: 'interview',
          location: interview.location,
          participants: [interview.candidateName],
          notes: interview.notes,
          status: interview.status,
          interviewType: interview.interviewType
        }));
        setCalendarEvents(events);
      } catch (err) {
        // In chi tiết exception
        if (err.response) {
          console.error("❌ API Error:", {
            status: err.response.status,
            headers: err.response.headers,
            data: err.response.data
          });
        } else if (err.request) {
          console.error("❌ No response từ server:", err.request);
        } else {
          console.error("❌ Error khi setup request:", err.message);
        }
        console.error("❌ Config:", err.config);
      }
    };

    fetchInterviews();
  }, []);


  const handleTabChange = (event, newValue) => setTabValue(newValue);

  const handleCreateInterview = () => {
    setSelectedInterview(null);
    setFormData({
      candidateName: '',
      candidateEmail: '',
      position: '',
      department: '',
      interviewType: 'Technical',
      scheduledDate: '',
      scheduledTime: '',
      duration: 60,
      location: '',
      notes: ''
    });
    setDialogMode('create');
    setOpenDialog(true);
  };

  const handleSaveInterview = async () => {
    try {
      // FE → BE mapping
      const payload = {
        candidateName: formData.candidateName,
        candidateEmail: formData.candidateEmail,
        jobPosition: formData.position,
        department: formData.department,
        interviewType: formData.interviewType,
        durationMinutes: formData.duration,
        interviewDate: formData.scheduledDate,
        interviewTime: formData.scheduledTime,
        location: formData.location,
        notes: formData.notes
      };

      if (dialogMode === 'create') {
        const res = await interviewService.create(payload);

        // Map BE → FE khi nhận về
        const newInterview = {
          id: res.data.id,
          candidateName: res.data.candidateName,
          candidateEmail: res.data.candidateEmail,
          position: res.data.jobPosition,
          department: res.data.department,
          interviewType: res.data.interviewType,
          scheduledDate: res.data.interviewDate,
          scheduledTime: res.data.interviewTime,
          duration: res.data.durationMinutes,
          location: res.data.location,
          notes: res.data.notes,
          status: res.data.status || 'scheduled'
        };

        setInterviews([...interviews, newInterview]);
        showSnackbar('Lịch phỏng vấn đã được tạo!', 'success');
      } else {
        const res = await interviewService.update(selectedInterview.id, payload);

        const updatedInterview = {
          id: res.data.id,
          candidateName: res.data.candidateName,
          candidateEmail: res.data.candidateEmail,
          position: res.data.jobPosition,
          department: res.data.department,
          interviewType: res.data.interviewType,
          scheduledDate: res.data.interviewDate,
          scheduledTime: res.data.interviewTime,
          duration: res.data.durationMinutes,
          location: res.data.location,
          notes: res.data.notes,
          status: res.data.status || 'scheduled'
        };

        setInterviews(interviews.map(i => i.id === selectedInterview.id ? updatedInterview : i));
        showSnackbar('Lịch phỏng vấn đã được cập nhật!', 'success');
      }
    } catch (err) {
      console.error("❌ API error:", err.response?.data || err.message);
      showSnackbar('Lỗi khi lưu lịch phỏng vấn', 'error');
    }
    setOpenDialog(false);
  };

  const handleEditInterview = (interview) => {
    setSelectedInterview(interview);
    setFormData({ ...interview });
    setDialogMode('edit');
    setOpenDialog(true);
  };

  const handleDeleteInterview = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa lịch phỏng vấn này?")) {
      try {
        await interviewService.delete(id);
        setInterviews(interviews.filter(i => i.id !== id));
        showSnackbar("Xóa lịch phỏng vấn thành công", "success");
      } catch (err) {
        console.error("❌ API error:", err.response?.data || err.message);
        showSnackbar("Không thể xóa lịch phỏng vấn", "error");
      }
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const getStatusColor = (status) => {
    const colors = {
      scheduled: 'success',
      pending: 'warning',
      completed: 'info',
      cancelled: 'error'
    };
    return colors[status] || 'default';
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <CalendarMonth color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4">Quản lý lịch phỏng vấn</Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={handleCreateInterview}>
          Tạo lịch phỏng vấn
        </Button>
      </Box>

      {/* Statistics */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card><CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h4" color="primary">{interviews.length}</Typography>
            <Typography variant="body2" color="text.secondary">Tổng lịch phỏng vấn</Typography>
          </CardContent></Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Lịch" />
          <Tab label="Danh sách" />
        </Tabs>
      </Paper>

      {/* Calendar View */}
      <TabPanel value={tabValue} index={0}>
        <Calendar events={calendarEvents} onEventClick={(event) => {
          const interview = interviews.find(i => i.id === event.id);
          if (interview) handleEditInterview(interview);
        }} />
      </TabPanel>

      {/* List View */}
      <TabPanel value={tabValue} index={1}>
        <Grid container spacing={3}>
          {interviews.map((interview) => (
            <Grid item xs={12} md={6} lg={4} key={interview.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 32, height: 32 }}><Person /></Avatar>
                      <Typography variant="h6">{interview.candidateName}</Typography>
                    </Box>
                    <Chip label={interview.status} color={getStatusColor(interview.status)} size="small" />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {interview.position} • {interview.department}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                    <Button size="small" startIcon={<Edit />} onClick={() => handleEditInterview(interview)}>Sửa</Button>
                    <Button size="small" color="error" startIcon={<Delete />} onClick={() => handleDeleteInterview(interview.id)}>Xóa</Button>
                    <Button size="small" startIcon={<VideoCall />} color="primary">Họp</Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      {/* Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>{dialogMode === 'create' ? 'Tạo lịch phỏng vấn' : 'Chỉnh sửa lịch phỏng vấn'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={6}>
              <TextField fullWidth label="Tên ứng viên" value={formData.candidateName}
                onChange={(e) => setFormData({ ...formData, candidateName: e.target.value })} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth label="Email ứng viên" type="email" value={formData.candidateEmail}
                onChange={(e) => setFormData({ ...formData, candidateEmail: e.target.value })} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth label="Vị trí" value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })} />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Phòng ban</InputLabel>
                <Select value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })}>
                  <MenuItem value="Engineering">Engineering</MenuItem>
                  <MenuItem value="Marketing">Marketing</MenuItem>
                  <MenuItem value="HR">HR</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth label="Ngày" type="date" value={formData.scheduledDate}
                onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })} InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth label="Giờ" type="time" value={formData.scheduledTime}
                onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })} InputLabelProps={{ shrink: true }} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Hủy</Button>
          <Button onClick={handleSaveInterview} variant="contained">
            {dialogMode === 'create' ? 'Tạo lịch' : 'Cập nhật'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default InterviewSchedule;
