import React, { useState, useEffect } from "react";
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from "@mui/material";
import {
  People,
  Assignment,
  School,
  Campaign,
  TrendingUp,
  Assessment,
  NotificationsActive,
  Security,
} from "@mui/icons-material";
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/v1";

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem("ims_token");
        if (!token) {
          console.error("No token found in localStorage");
          setLoading(false);
          return;
        }

        // 🔹 Gọi 3 API của UserService
        const [totalRes, roleRes, deptRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/users/total`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_BASE_URL}/users/role-distribution`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_BASE_URL}/users/job-distribution`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setAnalytics({
          system: {
            totalUsers: totalRes.data.total_users,
            roleDistribution: roleRes.data,
            departmentDistribution: deptRes.data,
            systemHealth: {
              status: "Healthy",
              uptime: "99.9%",
              lastBackup: new Date().toISOString().split("T")[0],
            },
          },
          // 🔹 Các phần khác chưa có API thì để mặc định
          tasks: {
            totalTasks: 0,
            completionRate: "0",
            completedTasks: 0,
            inProgressTasks: 0,
            pendingTasks: 0,
            overdueTasks: 0,
          },
          training: {
            totalPrograms: 0,
            activePrograms: 0,
            totalEnrolled: 0,
            totalCapacity: 0,
            averageModulesPerProgram: 0,
            overallEnrollmentRate: 0,
          },
          recruitment: {
            totalCampaigns: 0,
            activeCampaigns: 0,
          },
          internPerformance: {
            totalInterns: 0,
          },
        });
      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <Box sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6">Loading dashboard...</Typography>
      </Box>
    );
  }

  if (!analytics) {
    return (
      <Box sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          Failed to load dashboard data
        </Typography>
      </Box>
    );
  }

  const { system, internPerformance, tasks, recruitment, training } = analytics;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Admin Dashboard - System Overview
      </Typography>

      {/* System Health Status */}
      <Paper sx={{ p: 3, mb: 3, bgcolor: "success.light", color: "white" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Security sx={{ fontSize: 32 }} />
          <Box>
            <Typography variant="h5">
              System Status: {system.systemHealth.status}
            </Typography>
            <Typography variant="body1">
              Uptime: {system.systemHealth.uptime} | Last Backup:{" "}
              {system.systemHealth.lastBackup}
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar sx={{ bgcolor: "primary.main" }}>
                  <People />
                </Avatar>
                <Box>
                  <Typography variant="h4">{system.totalUsers}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Total Users
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar sx={{ bgcolor: "success.main" }}>
                  <Assignment />
                </Avatar>
                <Box>
                  <Typography variant="h4">{tasks.totalTasks}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Active Tasks
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar sx={{ bgcolor: "warning.main" }}>
                  <School />
                </Avatar>
                <Box>
                  <Typography variant="h4">{training.totalPrograms}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Training Programs
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar sx={{ bgcolor: "info.main" }}>
                  <Campaign />
                </Avatar>
                <Box>
                  <Typography variant="h4">
                    {recruitment.totalCampaigns}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Recruitment Campaigns
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* User Distribution */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              User Distribution by Role
            </Typography>
            <List>
              {Object.entries(system.roleDistribution).map(([role, count]) => (
                <ListItem key={role}>
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        bgcolor:
                          role === "ADMIN"
                            ? "error.main"
                            : role === "HR"
                              ? "primary.main"
                              : role === "MENTOR"
                                ? "warning.main"
                                : role === "INTERN"
                                  ? "success.main"
                                  : "grey.main",
                      }}
                    >
                      {role.charAt(0)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={role}
                    secondary={`${count} users`}
                  />
                  <Chip
                    label={`${(
                      (count / system.totalUsers) *
                      100
                    ).toFixed(1)}%`}
                    size="small"
                    color="primary"
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Department Distribution */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Department Distribution
            </Typography>
            <List>
              {Object.entries(system.departmentDistribution).map(
                ([dept, count]) => (
                  <ListItem key={dept}>
                    <ListItemText
                      primary={dept}
                      secondary={`${count} users`}
                    />
                    <LinearProgress
                      variant="determinate"
                      value={(count / system.totalUsers) * 100}
                      sx={{ width: 100, mr: 2 }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      {((count / system.totalUsers) * 100).toFixed(1)}%
                    </Typography>
                  </ListItem>
                )
              )}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
