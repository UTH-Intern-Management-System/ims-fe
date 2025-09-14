import React, { useEffect, useState } from 'react';
import { Grid, Paper, Typography, Box, Card, CardContent } from '@mui/material';
import {
  TrendingUp,
  School,
  CalendarMonth
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import axios from 'axios';

const CoordinatorDashboard = () => {
  const [totals, setTotals] = useState({
    interviews: 0,
    trainings: 0
  });

  // 📌 Gọi API từ 2 service khác nhau
  useEffect(() => {
    const fetchTotals = async () => {
      try {
        // Lấy tổng lịch phỏng vấn từ service interview (8082)
        const interviewRes = await axios.get("http://localhost:8082/api/v1/interviews/total");
        // Lấy tổng chương trình đào tạo từ service training (8081)
        const trainingRes = await axios.get("http://localhost:8081/api/v1/training-programs/total");


        setTotals({
          interviews: interviewRes.data.total_interviews,
          trainings: trainingRes.data.total_trainings
        });
      } catch (err) {
        console.error("❌ Lỗi khi fetch totals:", err);
      }
    };

    fetchTotals();
  }, []);

  const quickActions = [
    {
      title: 'Lịch phỏng vấn',
      description: 'Quản lý lịch phỏng vấn',
      icon: <CalendarMonth />,
      path: '/coordinator/interviews',
      color: 'primary.main',
      value: totals.interviews
    },
    {
      title: 'Theo dõi hiệu suất',
      description: 'Đánh giá tiến độ thực tập',
      icon: <TrendingUp />,
      path: '/coordinator/performance',
      color: 'success.main',
      value: '-' // placeholder
    },
    {
      title: 'Chương trình đào tạo',
      description: 'Quản lý khóa học',
      icon: <School />,
      path: '/coordinator/training',
      color: 'warning.main',
      value: totals.trainings
    }
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Coordinator Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Lên lịch phỏng vấn</Typography>
            <Typography variant="h4" color="primary" sx={{ mt: 1 }}>
              {totals.interviews}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Active Programs</Typography>
            <Typography variant="h4" color="success.main" sx={{ mt: 1 }}>
              {totals.trainings}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
        Thao tác nhanh
      </Typography>

      <Grid container spacing={3}>
        {quickActions.map((action, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 3
                }
              }}
              component={Link}
              to={action.path}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Box sx={{ color: action.color }}>
                    {action.icon}
                  </Box>
                  <Typography variant="h6">{action.title}</Typography>
                </Box>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                  {action.description}
                </Typography>
                <Typography variant="h5" fontWeight="bold" color={action.color}>
                  {action.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CoordinatorDashboard;
