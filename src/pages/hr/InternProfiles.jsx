// src/pages/InternProfiles.jsx
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  IconButton,
  Chip,
  TextField,
  Grid,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  Tooltip,
  Alert,
  Snackbar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import internService from "../../api/internService";

const InternProfiles = () => {
  const [interns, setInterns] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [dialogMode, setDialogMode] = useState("add");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    loadInterns();
  }, []);

  const loadInterns = async () => {
    try {
      const response = await internService.getAll();
      const mapped = response.data.map((i) => ({
        id: i.id,
        name: i.fullname,
        email: i.email,
        phone: i.phone_number,
        address: i.address,
        sex: i.sex,
        university: i.university,
        major: i.major,
        year: i.year,
        gpa: i.gpa,
        skills: i.skills ? i.skills.split(",").map((s) => s.trim()) : [],
        languages: i.languages
          ? i.languages.split(",").map((l) => l.trim())
          : [],
        notes: i.notes,
        position: i.applied_position,
        status: i.status.toLowerCase(),
      }));
      setInterns(mapped);
    } catch (error) {
      console.error("❌ Error loading interns:", error);
      showSnackbar("Không thể tải danh sách thực tập sinh", "error");
    }
  };

  const handleOpenDialog = (mode, intern = null) => {
    setDialogMode(mode);
    setSelectedIntern(intern);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedIntern(null);
  };

  const handleDeleteIntern = async (internId) => {
    if (window.confirm("Bạn có chắc muốn xóa hồ sơ này?")) {
      try {
        await internService.remove(internId);
        showSnackbar("Hồ sơ thực tập sinh đã được xóa!", "success");
        await loadInterns();
      } catch (error) {
        console.error("❌ Error deleting intern:", error);
        showSnackbar("Không thể xóa hồ sơ thực tập sinh", "error");
      }
    }
  };

  const handleStatusChange = async (internId, newStatus) => {
    try {
      await internService.updateStatus(internId, newStatus.toUpperCase());
      showSnackbar("Trạng thái đã được cập nhật!", "success");
      await loadInterns();
    } catch (error) {
      console.error("❌ Error updating status:", error);
      showSnackbar("Không thể cập nhật trạng thái", "error");
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "success";
      case "pending":
        return "warning";
      case "completed":
        return "info";
      case "rejected":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "active":
        return "Đang thực tập";
      case "pending":
        return "Chờ phê duyệt";
      case "completed":
        return "Hoàn thành";
      case "rejected":
        return "Từ chối";
      default:
        return status;
    }
  };

  const filteredInterns = interns.filter((intern) => {
    const matchesSearch =
      intern.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      intern.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      intern.university.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment =
      filterDepartment === "all" || intern.major === filterDepartment;
    const matchesStatus =
      filterStatus === "all" || intern.status === filterStatus;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4">Quản lý hồ sơ thực tập sinh</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog("add")}
        >
          Thêm thực tập sinh
        </Button>
      </Box>

      {/* Search + Filter */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              size="small"
              placeholder="Tìm kiếm theo tên, email, trường..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <SearchIcon sx={{ color: "text.secondary", mr: 1 }} />
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Trạng thái</InputLabel>
              <Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <MenuItem value="all">Tất cả</MenuItem>
                <MenuItem value="pending">Chờ phê duyệt</MenuItem>
                <MenuItem value="active">Đang thực tập</MenuItem>
                <MenuItem value="completed">Hoàn thành</MenuItem>
                <MenuItem value="rejected">Từ chối</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={loadInterns}
              fullWidth
            >
              Làm mới
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "grey.100" }}>
              <TableCell>Họ tên</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Số điện thoại</TableCell>
              <TableCell>Trường & Ngành</TableCell>
              <TableCell>Vị trí ứng tuyển</TableCell>
              <TableCell>Trạng thái</TableCell>
              <TableCell>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredInterns.map((intern) => (
              <TableRow key={intern.id} hover>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Avatar>{intern.name.charAt(0)}</Avatar>
                    <Typography>{intern.name}</Typography>
                  </Box>
                </TableCell>
                <TableCell>{intern.email}</TableCell>
                <TableCell>{intern.phone}</TableCell>
                <TableCell>
                  {intern.university} - {intern.major}
                </TableCell>
                <TableCell>{intern.position}</TableCell>
                <TableCell>
                  <Chip
                    label={getStatusText(intern.status)}
                    color={getStatusColor(intern.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Tooltip title="Xem chi tiết">
                    <IconButton
                      onClick={() => handleOpenDialog("view", intern)}
                      size="small"
                    >
                      <ViewIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Chỉnh sửa">
                    <IconButton
                      color="primary"
                      onClick={() => handleOpenDialog("edit", intern)}
                      size="small"
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Xóa">
                    <IconButton
                      color="error"
                      onClick={() => handleDeleteIntern(intern.id)}
                      size="small"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                  <FormControl size="small" sx={{ ml: 1, minWidth: 120 }}>
                    <Select
                      value={intern.status}
                      onChange={(e) =>
                        handleStatusChange(intern.id, e.target.value)
                      }
                    >
                      <MenuItem value="pending">Chờ phê duyệt</MenuItem>
                      <MenuItem value="active">Đang thực tập</MenuItem>
                      <MenuItem value="completed">Hoàn thành</MenuItem>
                      <MenuItem value="rejected">Từ chối</MenuItem>
                    </Select>
                  </FormControl>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Snackbar */}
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

export default InternProfiles;
