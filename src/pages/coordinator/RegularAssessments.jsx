import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  LinearProgress,
  Avatar,
  Divider,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Rating,
  TextareaAutosize
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Schedule as ScheduleIcon,
  Assessment as AssessmentIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Send as SendIcon
} from '@mui/icons-material';
import { regularAssessmentService } from '../../services/regularAssessmentService';
import internService from '../../services/internService';

const RegularAssessments = () => {
  const [assessments, setAssessments] = useState([]);
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState('create'); // 'create', 'edit', 'view', 'conduct'
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [activeStep, setActiveStep] = useState(0);

  // Form states
  const [formData, setFormData] = useState({
    internId: '',
    assessmentType: 'MONTHLY',
    scheduledDate: '',
    title: '',
    description: '',
    criteria: [
      { name: 'Technical Skills', weight: 25, score: 0 },
      { name: 'Communication', weight: 20, score: 0 },
      { name: 'Problem Solving', weight: 20, score: 0 },
      { name: 'Teamwork', weight: 15, score: 0 },
      { name: 'Initiative', weight: 10, score: 0 },
      { name: 'Time Management', weight: 10, score: 0 }
    ],
    feedback: '',
    actionItems: [''],
    nextAssessmentDate: ''
  });

  const assessmentSteps = [
    'Assessment Details',
    'Scoring Criteria',
    'Feedback & Action Items',
    'Review & Submit'
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [assessmentsData, internsData] = await Promise.all([
        regularAssessmentService.getAllAssessments(),
        internService.getAll()
      ]);
      setAssessments(assessmentsData);
      setInterns(internsData);
      setLoading(false);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const handleCreateAssessment = () => {
    setDialogMode('create');
    setSelectedAssessment(null);
    setFormData({
      internId: '',
      assessmentType: 'MONTHLY',
      scheduledDate: '',
      title: '',
      description: '',
      criteria: [
        { name: 'Technical Skills', weight: 25, score: 0 },
        { name: 'Communication', weight: 20, score: 0 },
        { name: 'Problem Solving', weight: 20, score: 0 },
        { name: 'Teamwork', weight: 15, score: 0 },
        { name: 'Initiative', weight: 10, score: 0 },
        { name: 'Time Management', weight: 10, score: 0 }
      ],
      feedback: '',
      actionItems: [''],
      nextAssessmentDate: ''
    });
    setActiveStep(0);
    setOpenDialog(true);
  };

  const handleConductAssessment = (assessment) => {
    setDialogMode('conduct');
    setSelectedAssessment(assessment);
    setFormData({
      ...assessment,
      criteria: assessment.criteria || [
        { name: 'Technical Skills', weight: 25, score: 0 },
        { name: 'Communication', weight: 20, score: 0 },
        { name: 'Problem Solving', weight: 20, score: 0 },
        { name: 'Teamwork', weight: 15, score: 0 },
        { name: 'Initiative', weight: 10, score: 0 },
        { name: 'Time Management', weight: 10, score: 0 }
      ]
    });
    setActiveStep(0);
    setOpenDialog(true);
  };

  const handleViewAssessment = (assessment) => {
    setDialogMode('view');
    setSelectedAssessment(assessment);
    setOpenDialog(true);
  };

  const handleSubmitAssessment = async () => {
    try {
      const totalScore = calculateTotalScore();
      const assessmentData = {
        ...formData,
        totalScore,
        status: dialogMode === 'conduct' ? 'COMPLETED' : 'SCHEDULED',
        completedAt: dialogMode === 'conduct' ? new Date() : null
      };

      if (dialogMode === 'create') {
        await regularAssessmentService.createAssessment(assessmentData);
      } else if (dialogMode === 'conduct') {
        await regularAssessmentService.completeAssessment(selectedAssessment.id, assessmentData);
      }

      loadData();
      setOpenDialog(false);
    } catch (error) {
      console.error('Error submitting assessment:', error);
    }
  };

  const calculateTotalScore = () => {
    return formData.criteria.reduce((total, criterion) => {
      return total + (criterion.score * criterion.weight / 100);
    }, 0);
  };

  const updateCriterionScore = (index, score) => {
    const newCriteria = [...formData.criteria];
    newCriteria[index].score = score;
    setFormData({ ...formData, criteria: newCriteria });
  };

  const addActionItem = () => {
    setFormData({
      ...formData,
      actionItems: [...formData.actionItems, '']
    });
  };

  const updateActionItem = (index, value) => {
    const newActionItems = [...formData.actionItems];
    newActionItems[index] = value;
    setFormData({ ...formData, actionItems: newActionItems });
  };

  const removeActionItem = (index) => {
    const newActionItems = formData.actionItems.filter((_, i) => i !== index);
    setFormData({ ...formData, actionItems: newActionItems });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SCHEDULED': return 'primary';
      case 'IN_PROGRESS': return 'warning';
      case 'COMPLETED': return 'success';
      case 'OVERDUE': return 'error';
      default: return 'default';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  const filteredAssessments = assessments.filter(assessment => {
    if (filterType !== 'all' && assessment.assessmentType !== filterType) return false;
    if (filterStatus !== 'all' && assessment.status !== filterStatus) return false;
    return true;
  });

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Intern</InputLabel>
                <Select
                  value={formData.internId}
                  label="Intern"
                  onChange={(e) => setFormData({ ...formData, internId: e.target.value })}
                >
                  {interns.map((intern) => (
                    <MenuItem key={intern.id} value={intern.id}>
                      {intern.firstName} {intern.lastName} - {intern.department}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Assessment Type</InputLabel>
                <Select
                  value={formData.assessmentType}
                  label="Assessment Type"
                  onChange={(e) => setFormData({ ...formData, assessmentType: e.target.value })}
                >
                  <MenuItem value="WEEKLY">Weekly</MenuItem>
                  <MenuItem value="MONTHLY">Monthly</MenuItem>
                  <MenuItem value="QUARTERLY">Quarterly</MenuItem>
                  <MenuItem value="FINAL">Final</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Scheduled Date"
                type="date"
                value={formData.scheduledDate}
                onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Next Assessment Date"
                type="date"
                value={formData.nextAssessmentDate}
                onChange={(e) => setFormData({ ...formData, nextAssessmentDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Assessment Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Scoring Criteria
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Rate each criterion on a scale of 1-10. The weighted average will be calculated automatically.
            </Typography>

            {formData.criteria.map((criterion, index) => (
              <Card key={index} sx={{ mb: 2 }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="subtitle1">
                      {criterion.name}
                    </Typography>
                    <Chip label={`${criterion.weight}%`} size="small" />
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="body2" sx={{ minWidth: 60 }}>
                      Score:
                    </Typography>
                    <Rating
                      value={criterion.score}
                      onChange={(event, newValue) => updateCriterionScore(index, newValue || 0)}
                      max={10}
                      size="large"
                    />
                    <Typography variant="h6" color="primary">
                      {criterion.score}/10
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            ))}

            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="subtitle2">
                Current Total Score: {calculateTotalScore().toFixed(1)}/10
              </Typography>
            </Alert>
          </Box>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Detailed Feedback
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={6}
                label="Assessment Feedback"
                value={formData.feedback}
                onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
                placeholder="Provide detailed feedback on the intern's performance, strengths, and areas for improvement..."
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Action Items
              </Typography>
              {formData.actionItems.map((item, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <TextField
                    fullWidth
                    label={`Action Item ${index + 1}`}
                    value={item}
                    onChange={(e) => updateActionItem(index, e.target.value)}
                  />
                  <IconButton
                    onClick={() => removeActionItem(index)}
                    disabled={formData.actionItems.length === 1}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              ))}
              <Button
                startIcon={<AddIcon />}
                onClick={addActionItem}
                variant="outlined"
              >
                Add Action Item
              </Button>
            </Grid>
          </Grid>
        );

      case 3:
        const selectedIntern = interns.find(i => i.id === formData.internId);
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Assessment Summary
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>
                      Intern Information
                    </Typography>
                    <Typography variant="body1">
                      {selectedIntern?.firstName} {selectedIntern?.lastName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedIntern?.department} - {selectedIntern?.position}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>
                      Assessment Details
                    </Typography>
                    <Typography variant="body2">
                      Type: {formData.assessmentType}
                    </Typography>
                    <Typography variant="body2">
                      Date: {formData.scheduledDate}
                    </Typography>
                    <Typography variant="body2">
                      Next Assessment: {formData.nextAssessmentDate}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>
                      Overall Score
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Typography variant="h4" color={getScoreColor(calculateTotalScore() * 10)}>
                        {calculateTotalScore().toFixed(1)}/10
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={calculateTotalScore() * 10}
                        sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>Regular Assessments</Typography>
        <LinearProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Regular Assessments</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateAssessment}
        >
          Schedule Assessment
        </Button>
      </Box>

      {/* Filters */}
      <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Type</InputLabel>
          <Select
            value={filterType}
            label="Type"
            onChange={(e) => setFilterType(e.target.value)}
          >
            <MenuItem value="all">All Types</MenuItem>
            <MenuItem value="WEEKLY">Weekly</MenuItem>
            <MenuItem value="MONTHLY">Monthly</MenuItem>
            <MenuItem value="QUARTERLY">Quarterly</MenuItem>
            <MenuItem value="FINAL">Final</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={filterStatus}
            label="Status"
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="SCHEDULED">Scheduled</MenuItem>
            <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
            <MenuItem value="COMPLETED">Completed</MenuItem>
            <MenuItem value="OVERDUE">Overdue</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Assessments Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Intern</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Scheduled Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Score</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAssessments.map((assessment) => {
              const intern = interns.find(i => i.id === assessment.internId);
              return (
                <TableRow key={assessment.id}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 32, height: 32 }}>
                        <PersonIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="body2">
                          {intern?.firstName} {intern?.lastName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {intern?.department}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={assessment.assessmentType}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>{assessment.scheduledDate}</TableCell>
                  <TableCell>
                    <Chip
                      label={assessment.status}
                      color={getStatusColor(assessment.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {assessment.totalScore ? (
                      <Typography
                        variant="body2"
                        color={getScoreColor(assessment.totalScore * 10)}
                        fontWeight="bold"
                      >
                        {assessment.totalScore.toFixed(1)}/10
                      </Typography>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        Not completed
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          onClick={() => handleViewAssessment(assessment)}
                        >
                          <ViewIcon />
                        </IconButton>
                      </Tooltip>
                      {assessment.status === 'SCHEDULED' && (
                        <Tooltip title="Conduct Assessment">
                          <IconButton
                            size="small"
                            onClick={() => handleConductAssessment(assessment)}
                            color="primary"
                          >
                            <AssessmentIcon />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Assessment Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {dialogMode === 'create' && 'Schedule New Assessment'}
          {dialogMode === 'conduct' && 'Conduct Assessment'}
          {dialogMode === 'view' && 'Assessment Details'}
        </DialogTitle>

        <DialogContent>
          {(dialogMode === 'create' || dialogMode === 'conduct') && (
            <Box sx={{ mb: 3 }}>
              <Stepper activeStep={activeStep} alternativeLabel>
                {assessmentSteps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Box>
          )}

          <Box sx={{ mt: 3 }}>
            {dialogMode === 'view' ? (
              <Box>
                {/* View mode content */}
                <Typography variant="h6">Assessment completed successfully</Typography>
              </Box>
            ) : (
              renderStepContent(activeStep)
            )}
          </Box>
        </DialogContent>

        <DialogActions>
          {dialogMode !== 'view' && (
            <>
              <Button onClick={() => setOpenDialog(false)}>
                Cancel
              </Button>
              {activeStep > 0 && (
                <Button onClick={() => setActiveStep(activeStep - 1)}>
                  Back
                </Button>
              )}
              {activeStep < assessmentSteps.length - 1 ? (
                <Button
                  variant="contained"
                  onClick={() => setActiveStep(activeStep + 1)}
                >
                  Next
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleSubmitAssessment}
                  startIcon={<SendIcon />}
                >
                  {dialogMode === 'conduct' ? 'Complete Assessment' : 'Schedule Assessment'}
                </Button>
              )}
            </>
          )}
          {dialogMode === 'view' && (
            <Button onClick={() => setOpenDialog(false)}>
              Close
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RegularAssessments;
