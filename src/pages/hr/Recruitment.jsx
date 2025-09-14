// src/pages/Recruitment.jsx
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Snackbar,
  Alert,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  ExpandMore as ExpandMoreIcon,
  Assignment as AssignmentIcon,
  People as PeopleIcon,
  Business as BusinessIcon,
  CalendarToday as CalendarTodayIcon,
  CheckCircle as CheckCircleIcon,
  TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";
import recruitmentService from "../../api/recruitmentService";

const Recruitment = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [dialogMode, setDialogMode] = useState("add");
  const [formData, setFormData] = useState({
    title: "",
    department: "",
    positions: "",
    startDate: "",
    endDate: "",
    requirements: [],
    benefits: [],
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      setLoading(true);
      const res = await recruitmentService.getAllCampaigns();
      setCampaigns(res.data);
    } catch (error) {
      console.error("❌ Error loading campaigns:", error);
      showSnackbar("Không thể tải dữ liệu tuyển dụng", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (mode, campaign = null) => {
    setDialogMode(mode);
    if (mode === "edit" && campaign) {
      setSelectedCampaign(campaign);
      setFormData({
        title: campaign.title,
        department: campaign.department,
        positions: campaign.positions.toString(),
        startDate: campaign.startDate,
        endDate: campaign.endDate,
        requirements: campaign.requirements || [],
        benefits: campaign.benefits || [],
      });
    } else {
      setSelectedCampaign(null);
      setFormData({
        title: "",
        department: "",
        positions: "",
        startDate: "",
        endDate: "",
        requirements: [],
        benefits: [],
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCampaign(null);
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        ...formData,
        positions: parseInt(formData.positions, 10),
        createdBy: 3, // test fix HR userId
      };

      if (dialogMode === "add") {
        await recruitmentService.createCampaign(payload);
        showSnackbar("Chiến dịch đã được tạo!", "success");
      } else {
        await recruitmentService.updateCampaign(selectedCampaign.id, payload);
        showSnackbar("Chiến dịch đã được cập nhật!", "success");
      }
      handleCloseDialog();
      loadCampaigns();
    } catch (error) {
      console.error("❌ Error saving campaign:", error);
      showSnackbar("Lỗi khi lưu chiến dịch", "error");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa chiến dịch này?")) {
      try {
        await recruitmentService.deleteCampaign(id);
        showSnackbar("Chiến dịch đã bị xóa!", "success");
        loadCampaigns();
      } catch (error) {
        console.error("❌ Error deleting campaign:", error);
        showSnackbar("Lỗi khi xóa chiến dịch", "error");
      }
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <LinearProgress />
        <Typography sx={{ mt: 2, textAlign: "center" }}>
          Đang tải dữ liệu tuyển dụng...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4">Quản lý tuyển dụng</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog("add")}
        >
          Tạo chiến dịch
        </Button>
      </Box>

      {/* Analytics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <AssignmentIcon color="primary" sx={{ mr: 1 }} />
              <Typography variant="h6">{campaigns.length}</Typography>
              <Typography variant="body2">Tổng chiến dịch</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* List campaigns */}
      <Grid container spacing={3}>
        {campaigns.map((c) => (
          <Grid item xs={12} md={6} key={c.id}>
            <Card>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="h6">{c.title}</Typography>
                  <Box>
                    <IconButton onClick={() => handleOpenDialog("edit", c)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(c.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Box>
                <Typography variant="body2">
                  <BusinessIcon fontSize="small" sx={{ mr: 1 }} />
                  {c.department}
                </Typography>
                <Typography variant="body2">
                  <CalendarTodayIcon fontSize="small" sx={{ mr: 1 }} />
                  {c.startDate} - {c.endDate}
                </Typography>
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>Yêu cầu</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <List>
                      {c.requirements?.map((r, i) => (
                        <ListItem key={i}>
                          <ListItemIcon>
                            <CheckCircleIcon fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={r} />
                        </ListItem>
                      ))}
                    </List>
                  </AccordionDetails>
                </Accordion>
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>Lợi ích</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <List>
                      {c.benefits?.map((b, i) => (
                        <ListItem key={i}>
                          <ListItemIcon>
                            <TrendingUpIcon fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={b} />
                        </ListItem>
                      ))}
                    </List>
                  </AccordionDetails>
                </Accordion>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {dialogMode === "add" ? "Tạo chiến dịch mới" : "Chỉnh sửa chiến dịch"}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Tiêu đề"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Phòng ban</InputLabel>
            <Select
              value={formData.department}
              onChange={(e) =>
                setFormData({ ...formData, department: e.target.value })
              }
            >
              <MenuItem value="Engineering">Engineering</MenuItem>
              <MenuItem value="Marketing">Marketing</MenuItem>
              <MenuItem value="Sales">Sales</MenuItem>
              <MenuItem value="HR">HR</MenuItem>
              <MenuItem value="Finance">Finance</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            type="number"
            label="Số lượng"
            value={formData.positions}
            onChange={(e) =>
              setFormData({ ...formData, positions: e.target.value })
            }
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            type="date"
            label="Ngày bắt đầu"
            value={formData.startDate}
            onChange={(e) =>
              setFormData({ ...formData, startDate: e.target.value })
            }
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            type="date"
            label="Ngày kết thúc"
            value={formData.endDate}
            onChange={(e) =>
              setFormData({ ...formData, endDate: e.target.value })
            }
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Hủy</Button>
          <Button onClick={handleSubmit} variant="contained">
            {dialogMode === "add" ? "Tạo mới" : "Cập nhật"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Recruitment;
