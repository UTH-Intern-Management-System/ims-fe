import React, { useState, useEffect } from 'react';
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
  TextField,
  Button,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
  Grid,
  Card,
  CardContent,
  Avatar,
  Tooltip
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  Add as AddIcon,
  Block as BlockIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Visibility as ViewIcon,
  Lock as LockIcon,
  LockOpen as UnlockIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import { DeleteConfirmationDialog, StatusChangeConfirmationDialog } from '../../components/common/ConfirmationDialog';
import userService from '../../api/userService';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [dialogMode, setDialogMode] = useState('add');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [deleteDialog, setDeleteDialog] = useState({ open: false, user: null });
  const [statusDialog, setStatusDialog] = useState({ open: false, user: null });

  // 📌 Load users từ API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await userService.getAllUsers();
        // BE trả về fullname, phone_number, role_id, status...
        const mappedUsers = res.data.map(u => ({
          id: u.id,
          name: u.fullname,
          email: u.email,
          role: u.role_id === 1 ? 'ADMIN' :
            u.role_id === 2 ? 'HR' :
              u.role_id === 3 ? 'MENTOR' :
                u.role_id === 4 ? 'COORDINATOR' : 'INTERN',
          status: u.status,
          department: u.job || 'Chưa cập nhật',
          phone: u.phone_number,
          createdAt: new Date().toISOString(),
          lastLogin: null,
          avatar: u.fullname ? u.fullname[0] : 'U',
          emailVerified: true,
          twoFactorEnabled: false,
          permissions: []
        }));
        setUsers(mappedUsers);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };

    fetchUsers();
  }, []);

  const handleOpenDialog = (mode, user = null) => {
    setDialogMode(mode);
    setSelectedUser(user);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedUser(null);
  };

  const handleSubmitUser = async (userData) => {
    try {
      if (dialogMode === 'add') {
        const payload = {
          fullname: userData.name,
          phone_number: userData.phone,
          email: userData.email,
          password: "Intern123@",
          retype_password: "Intern123@",
          address: "Chưa cập nhật",
          job: userData.department || "Intern",
          sex: "Male",
          role_id: userData.role === "ADMIN" ? 1 :
            userData.role === "HR" ? 2 :
              userData.role === "MENTOR" ? 3 :
                userData.role === "COORDINATOR" ? 4 : 5
        };

        await userService.createUser(payload);
        showSnackbar('Người dùng đã được tạo thành công!', 'success');
      } else {
        await userService.updateUser(selectedUser.id, userData);
        showSnackbar('Người dùng đã được cập nhật thành công!', 'success');
      }

      // refresh danh sách
      const res = await userService.getAllUsers();
      const mappedUsers = res.data.map(u => ({
        id: u.id,
        name: u.fullname,
        email: u.email,
        role: u.role_id === 1 ? 'ADMIN' :
          u.role_id === 2 ? 'HR' :
            u.role_id === 3 ? 'MENTOR' :
              u.role_id === 4 ? 'COORDINATOR' : 'INTERN',
        status: u.status,
        department: u.job || 'Chưa cập nhật',
        phone: u.phone_number,
        createdAt: new Date().toISOString(),
        lastLogin: null,
        avatar: u.fullname ? u.fullname[0] : 'U',
        emailVerified: true,
        twoFactorEnabled: false,
        permissions: []
      }));
      setUsers(mappedUsers);

    } catch (err) {
      console.error("❌ API error:", err);

      if (err.response) {
        // BE có trả body
        const msg = Array.isArray(err.response.data)
          ? err.response.data.join(", ") // validation errors dạng list
          : err.response.data; // lỗi dạng string
        showSnackbar(msg, "error");
      } else {
        showSnackbar("Lỗi kết nối server!", "error");
      }
    } finally {
      handleCloseDialog();
    }
  };



  const handleDeleteUser = (user) => {
    setDeleteDialog({ open: true, user });
  };

  const confirmDeleteUser = async () => {
    try {
      await userService.deleteUser(deleteDialog.user.id);
      setUsers(users.filter(u => u.id !== deleteDialog.user.id));
      showSnackbar('Người dùng đã được xóa thành công!', 'success');
    } catch (err) {
      console.error(err);
      showSnackbar('Lỗi khi xóa người dùng', 'error');
    }
    setDeleteDialog({ open: false, user: null });
  };

  const handleToggleStatus = (user) => {
    setStatusDialog({ open: true, user });
  };

  const confirmToggleStatus = async () => {
    try {
      // gọi API toggleStatus nếu có
      const updatedUsers = users.map(u =>
        u.id === statusDialog.user.id
          ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
          : u
      );
      setUsers(updatedUsers);
      showSnackbar('Trạng thái người dùng đã được cập nhật!', 'success');
    } catch (err) {
      showSnackbar('Lỗi khi đổi trạng thái', 'error');
    }
    setStatusDialog({ open: false, user: null });
  };

  const handleToggleTwoFactor = (userId) => {
    const updatedUsers = users.map(u =>
      u.id === userId ? { ...u, twoFactorEnabled: !u.twoFactorEnabled } : u
    );
    setUsers(updatedUsers);
    showSnackbar('Cài đặt 2FA đã được cập nhật!', 'success');
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'ADMIN': return 'error';
      case 'HR': return 'primary';
      case 'MENTOR': return 'warning';
      case 'COORDINATOR': return 'info';
      case 'INTERN': return 'success';
      default: return 'default';
    }
  };

  const getStatusColor = (status) => {
    return status === 'active' ? 'success' : 'error';
  };

  const getStatusText = (status) => {
    return status === 'active' ? 'Hoạt động' : 'Không hoạt động';
  };

  const getRoleText = (role) => {
    switch (role) {
      case 'ADMIN': return 'Quản trị viên';
      case 'HR': return 'Quản lý nhân sự';
      case 'MENTOR': return 'Mentor';
      case 'COORDINATOR': return 'Điều phối viên';
      case 'INTERN': return 'Thực tập sinh';
      default: return role;
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = (user.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.department || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });


  const userStats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    inactive: users.filter(u => u.status === 'inactive').length,
    admin: users.filter(u => u.role_id === 'ADMIN').length,
    hr: users.filter(u => u.role_id === 'HR').length,
    mentor: users.filter(u => u.role_id === 'MENTOR').length,
    coordinator: users.filter(u => u.role_id === 'COORDINATOR').length,
    intern: users.filter(u => u.role_id === 'INTERN').length
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Quản lý người dùng
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog('add')}
        >
          Thêm người dùng
        </Button>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={2}>
          <Card><CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h4" color="primary">{userStats.total}</Typography>
            <Typography variant="body2" color="text.secondary">Tổng số</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={2}>
          <Card><CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h4" color="success.main">{userStats.active}</Typography>
            <Typography variant="body2" color="text.secondary">Hoạt động</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={2}>
          <Card><CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h4" color="error.main">{userStats.inactive}</Typography>
            <Typography variant="body2" color="text.secondary">Không hoạt động</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={2}>
          <Card><CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h4" color="warning.main">{userStats.mentor}</Typography>
            <Typography variant="body2" color="text.secondary">Mentor</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={2}>
          <Card><CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h4" color="info.main">{userStats.coordinator}</Typography>
            <Typography variant="body2" color="text.secondary">Điều phối viên</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={2}>
          <Card><CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h4" color="success.main">{userStats.intern}</Typography>
            <Typography variant="body2" color="text.secondary">Thực tập sinh</Typography>
          </CardContent></Card>
        </Grid>
      </Grid>

      {/* Search and Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth size="small"
              placeholder="Tìm kiếm người dùng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{ startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} /> }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Vai trò</InputLabel>
              <Select value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
                <MenuItem value="all">Tất cả</MenuItem>
                <MenuItem value="ADMIN">Quản trị viên</MenuItem>
                <MenuItem value="HR">Quản lý nhân sự</MenuItem>
                <MenuItem value="MENTOR">Mentor</MenuItem>
                <MenuItem value="COORDINATOR">Điều phối viên</MenuItem>
                <MenuItem value="INTERN">Thực tập sinh</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Trạng thái</InputLabel>
              <Select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <MenuItem value="all">Tất cả</MenuItem>
                <MenuItem value="active">Hoạt động</MenuItem>
                <MenuItem value="inactive">Không hoạt động</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              variant="outlined" startIcon={<RefreshIcon />}
              onClick={() => { setSearchTerm(''); setFilterRole('all'); setFilterStatus('all'); }}
              fullWidth
            >
              Làm mới
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Users Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'grey.100' }}>
              <TableCell><strong>Người dùng</strong></TableCell>
              <TableCell><strong>Thông tin liên hệ</strong></TableCell>
              <TableCell><strong>Vai trò & Phòng ban</strong></TableCell>
              <TableCell><strong>Trạng thái</strong></TableCell>
              <TableCell><strong>Bảo mật</strong></TableCell>
              <TableCell><strong>Hoạt động</strong></TableCell>
              <TableCell><strong>Thao tác</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id} hover>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: user.role === 'ADMIN' ? 'error.main' : 'primary.main' }}>
                      {user.avatar}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">{user.name}</Typography>
                      <Typography variant="caption" color="text.secondary">ID: {user.id}</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2" fontWeight="bold">{user.email}</Typography>
                    <Typography variant="caption" color="text.secondary">{user.phone}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Chip label={getRoleText(user.role)} color={getRoleColor(user.role)} size="small" sx={{ mb: 1 }} />
                    <Typography variant="caption" color="text.secondary" display="block">
                      {user.department}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip label={getStatusText(user.status)} color={getStatusColor(user.status)} size="small" />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Chip
                      icon={user.twoFactorEnabled ? <CheckCircleIcon /> : <WarningIcon />}
                      label={user.twoFactorEnabled ? '2FA Bật' : '2FA Tắt'}
                      color={user.twoFactorEnabled ? 'success' : 'warning'}
                      size="small"
                      variant="outlined"
                    />
                    <Chip
                      icon={user.emailVerified ? <CheckCircleIcon /> : <WarningIcon />}
                      label={user.emailVerified ? 'Email xác thực' : 'Email chưa xác thực'}
                      color={user.emailVerified ? 'success' : 'warning'}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">Đăng nhập cuối:</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('vi-VN') : 'Chưa đăng nhập'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Tạo: {new Date(user.createdAt).toLocaleDateString('vi-VN')}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Tooltip title="Xem chi tiết">
                      <IconButton size="small" onClick={() => handleOpenDialog('view', user)}>
                        <ViewIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Chỉnh sửa">
                      <IconButton size="small" color="primary" onClick={() => handleOpenDialog('edit', user)}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title={user.status === 'active' ? 'Vô hiệu hóa' : 'Kích hoạt'}>
                      <IconButton
                        size="small"
                        color={user.status === 'active' ? 'warning' : 'success'}
                        onClick={() => handleToggleStatus(user)}
                      >
                        {user.status === 'active' ? <BlockIcon /> : <CheckCircleIcon />}
                      </IconButton>
                    </Tooltip>
                    <Tooltip title={user.twoFactorEnabled ? 'Tắt 2FA' : 'Bật 2FA'}>
                      <IconButton
                        size="small"
                        color={user.twoFactorEnabled ? 'warning' : 'success'}
                        onClick={() => handleToggleTwoFactor(user.id)}
                      >
                        {user.twoFactorEnabled ? <LockIcon /> : <UnlockIcon />}
                      </IconButton>
                    </Tooltip>
                    {user.role !== 'ADMIN' && (
                      <Tooltip title="Xóa người dùng">
                        <IconButton size="small" color="error" onClick={() => handleDeleteUser(user)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialogs */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {dialogMode === 'add' ? 'Thêm người dùng mới' :
            dialogMode === 'edit' ? 'Chỉnh sửa người dùng' : 'Chi tiết người dùng'}
        </DialogTitle>
        <DialogContent>
          <UserForm mode={dialogMode} user={selectedUser} onSubmit={handleSubmitUser} onClose={handleCloseDialog} />
        </DialogContent>
      </Dialog>

      <DeleteConfirmationDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, user: null })}
        onConfirm={confirmDeleteUser}
        itemName={deleteDialog.user?.name}
        itemType="người dùng"
      />

      <StatusChangeConfirmationDialog
        open={statusDialog.open}
        onClose={() => setStatusDialog({ open: false, user: null })}
        onConfirm={confirmToggleStatus}
        currentStatus={statusDialog.user?.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
        newStatus={statusDialog.user?.status === 'active' ? 'Không hoạt động' : 'Hoạt động'}
        itemName={statusDialog.user?.name}
        consequences={statusDialog.user?.status === 'active' ? [
          'Người dùng sẽ không thể đăng nhập vào hệ thống',
          'Tất cả phiên đăng nhập hiện tại sẽ bị hủy',
          'Quyền truy cập vào các tính năng sẽ bị tạm ngưng'
        ] : [
          'Người dùng sẽ có thể đăng nhập trở lại',
          'Quyền truy cập sẽ được khôi phục theo vai trò'
        ]}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

// 📌 User Form Component
const UserForm = ({ mode, user, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'INTERN',
    department: user?.department || '',
    phone: user?.phone || '',
    permissions: user?.permissions || []
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ pt: 2 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TextField fullWidth label="Tên đầy đủ" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} required sx={{ mb: 2 }} />
          <TextField fullWidth label="Email" type="email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} required sx={{ mb: 2 }} />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Vai trò</InputLabel>
            <Select value={formData.role} onChange={(e) => handleChange('role', e.target.value)} label="Vai trò">
              <MenuItem value="INTERN">Thực tập sinh</MenuItem>
              <MenuItem value="MENTOR">Mentor</MenuItem>
              <MenuItem value="COORDINATOR">Điều phối viên</MenuItem>
              <MenuItem value="HR">Quản lý nhân sự</MenuItem>
              <MenuItem value="ADMIN">Quản trị viên</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField fullWidth label="Phòng ban" value={formData.department} onChange={(e) => handleChange('department', e.target.value)} sx={{ mb: 2 }} />
          <TextField fullWidth label="Số điện thoại" value={formData.phone} onChange={(e) => handleChange('phone', e.target.value)} sx={{ mb: 2 }} />
        </Grid>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
        <Button onClick={onClose}>Hủy</Button>
        <Button type="submit" variant="contained">{mode === 'add' ? 'Thêm người dùng' : 'Cập nhật'}</Button>
      </Box>
    </Box>
  );
};

export default UserManagement;
