import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  Chip,
  Avatar,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Paper,
  Badge
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Lightbulb as LightbulbIcon,
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  Star as StarIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  ExpandMore as ExpandMoreIcon,
  Close as CloseIcon,
  Bookmark as BookmarkIcon,
  Share as ShareIcon,
  Refresh as RefreshIcon,
  Psychology as PsychologyIcon,
  EmojiObjects as EmojiObjectsIcon,
  Timeline as TimelineIcon,
  GpsFixed as TargetIcon
} from '@mui/icons-material';
import { automatedSuggestionsService } from '../../services/automatedSuggestionsService';

const AutomatedSuggestions = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSuggestion, setSelectedSuggestion] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [dismissedSuggestions, setDismissedSuggestions] = useState(new Set());
  const [bookmarkedSuggestions, setBookmarkedSuggestions] = useState(new Set());
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    loadSuggestions();
  }, []);

  const loadSuggestions = async () => {
    try {
      const data = await automatedSuggestionsService.getPersonalizedSuggestions('intern-001');
      setSuggestions(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading suggestions:', error);
      setLoading(false);
    }
  };

  const handleViewSuggestion = (suggestion) => {
    setSelectedSuggestion(suggestion);
    setOpenDialog(true);
  };

  const handleDismissSuggestion = (suggestionId) => {
    const newDismissed = new Set(dismissedSuggestions);
    newDismissed.add(suggestionId);
    setDismissedSuggestions(newDismissed);
  };

  const handleBookmarkSuggestion = (suggestionId) => {
    const newBookmarked = new Set(bookmarkedSuggestions);
    if (newBookmarked.has(suggestionId)) {
      newBookmarked.delete(suggestionId);
    } else {
      newBookmarked.add(suggestionId);
    }
    setBookmarkedSuggestions(newBookmarked);
  };

  const handleAcceptSuggestion = async (suggestionId) => {
    try {
      await automatedSuggestionsService.acceptSuggestion(suggestionId);
      loadSuggestions(); // Refresh suggestions
    } catch (error) {
      console.error('Error accepting suggestion:', error);
    }
  };

  const refreshSuggestions = async () => {
    setLoading(true);
    await loadSuggestions();
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'skill_development': return <SchoolIcon />;
      case 'performance_improvement': return <TrendingUpIcon />;
      case 'learning_resources': return <LightbulbIcon />;
      case 'task_optimization': return <AssignmentIcon />;
      case 'career_guidance': return <TargetIcon />;
      case 'time_management': return <ScheduleIcon />;
      default: return <EmojiObjectsIcon />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'skill_development': return 'primary';
      case 'performance_improvement': return 'success';
      case 'learning_resources': return 'info';
      case 'task_optimization': return 'warning';
      case 'career_guidance': return 'secondary';
      case 'time_management': return 'error';
      default: return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH': return 'error';
      case 'MEDIUM': return 'warning';
      case 'LOW': return 'success';
      default: return 'default';
    }
  };

  const filteredSuggestions = suggestions.filter(suggestion => {
    if (dismissedSuggestions.has(suggestion.id)) return false;
    if (filterCategory !== 'all' && suggestion.category !== filterCategory) return false;
    return true;
  });

  const groupedSuggestions = filteredSuggestions.reduce((groups, suggestion) => {
    const category = suggestion.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(suggestion);
    return groups;
  }, {});

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>AI-Powered Suggestions</Typography>
        <LinearProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            AI-Powered Suggestions
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Personalized recommendations to enhance your internship experience
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={refreshSuggestions}
          disabled={loading}
        >
          Refresh
        </Button>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <PsychologyIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6">{suggestions.length}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Suggestions
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'success.main' }}>
                  <StarIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {suggestions.filter(s => s.priority === 'HIGH').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    High Priority
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'info.main' }}>
                  <BookmarkIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6">{bookmarkedSuggestions.size}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Bookmarked
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'warning.main' }}>
                  <TimelineIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {Math.round(suggestions.reduce((sum, s) => sum + s.confidence, 0) / suggestions.length)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Confidence
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Suggestions by Category */}
      {Object.entries(groupedSuggestions).map(([category, categorySuggestions]) => (
        <Accordion key={category} defaultExpanded sx={{ mb: 2 }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: `${getCategoryColor(category)}.main`, width: 32, height: 32 }}>
                {getCategoryIcon(category)}
              </Avatar>
              <Typography variant="h6">
                {category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Typography>
              <Badge badgeContent={categorySuggestions.length} color="primary" />
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              {categorySuggestions.map((suggestion) => (
                <Grid item xs={12} md={6} key={suggestion.id}>
                  <Card 
                    sx={{ 
                      height: '100%',
                      position: 'relative',
                      '&:hover': { boxShadow: 4 }
                    }}
                  >
                    {bookmarkedSuggestions.has(suggestion.id) && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          zIndex: 1
                        }}
                      >
                        <BookmarkIcon color="primary" />
                      </Box>
                    )}

                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                        <Avatar sx={{ bgcolor: `${getCategoryColor(suggestion.category)}.main` }}>
                          {getCategoryIcon(suggestion.category)}
                        </Avatar>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="h6" component="h3">
                            {suggestion.title}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                            <Chip
                              label={suggestion.priority}
                              color={getPriorityColor(suggestion.priority)}
                              size="small"
                            />
                            <Chip
                              label={`${suggestion.confidence}% confidence`}
                              variant="outlined"
                              size="small"
                            />
                          </Box>
                        </Box>
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {suggestion.description}
                      </Typography>

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          Expected Impact:
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={suggestion.expectedImpact}
                          sx={{ mt: 0.5, height: 6, borderRadius: 3 }}
                        />
                      </Box>

                      {suggestion.tags && (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                          {suggestion.tags.slice(0, 3).map((tag, index) => (
                            <Chip
                              key={index}
                              label={tag}
                              size="small"
                              variant="outlined"
                            />
                          ))}
                        </Box>
                      )}
                    </CardContent>

                    <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleViewSuggestion(suggestion)}
                      >
                        View Details
                      </Button>
                      
                      <Box>
                        <Tooltip title="Bookmark">
                          <IconButton
                            size="small"
                            onClick={() => handleBookmarkSuggestion(suggestion.id)}
                            color={bookmarkedSuggestions.has(suggestion.id) ? "primary" : "default"}
                          >
                            <BookmarkIcon />
                          </IconButton>
                        </Tooltip>
                        
                        <Tooltip title="Dismiss">
                          <IconButton
                            size="small"
                            onClick={() => handleDismissSuggestion(suggestion.id)}
                          >
                            <CloseIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </AccordionDetails>
        </Accordion>
      ))}

      {filteredSuggestions.length === 0 && (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <EmojiObjectsIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No suggestions available
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Complete more tasks and assessments to receive personalized suggestions
          </Typography>
        </Paper>
      )}

      {/* Suggestion Detail Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
        fullWidth
      >
        {selectedSuggestion && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: `${getCategoryColor(selectedSuggestion.category)}.main` }}>
                  {getCategoryIcon(selectedSuggestion.category)}
                </Avatar>
                <Box>
                  <Typography variant="h6">{selectedSuggestion.title}</Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                    <Chip
                      label={selectedSuggestion.priority}
                      color={getPriorityColor(selectedSuggestion.priority)}
                      size="small"
                    />
                    <Chip
                      label={selectedSuggestion.category.replace('_', ' ')}
                      variant="outlined"
                      size="small"
                    />
                  </Box>
                </Box>
              </Box>
            </DialogTitle>
            
            <DialogContent>
              <Typography variant="body1" sx={{ mb: 3 }}>
                {selectedSuggestion.description}
              </Typography>

              {selectedSuggestion.reasoning && (
                <Alert severity="info" sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Why this suggestion?
                  </Typography>
                  <Typography variant="body2">
                    {selectedSuggestion.reasoning}
                  </Typography>
                </Alert>
              )}

              {selectedSuggestion.actionSteps && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Recommended Action Steps:
                  </Typography>
                  <List>
                    {selectedSuggestion.actionSteps.map((step, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <CheckCircleIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={step} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}

              {selectedSuggestion.resources && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Related Resources:
                  </Typography>
                  <List>
                    {selectedSuggestion.resources.map((resource, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <SchoolIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText 
                          primary={resource.title}
                          secondary={resource.description}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="caption" color="text.secondary">
                  Confidence: {selectedSuggestion.confidence}% | 
                  Expected Impact: {selectedSuggestion.expectedImpact}%
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Generated: {new Date(selectedSuggestion.createdAt).toLocaleDateString()}
                </Typography>
              </Box>
            </DialogContent>
            
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>
                Close
              </Button>
              <Button
                variant="outlined"
                startIcon={<ShareIcon />}
                onClick={() => {/* Share functionality */}}
              >
                Share
              </Button>
              <Button
                variant="contained"
                startIcon={<CheckCircleIcon />}
                onClick={() => {
                  handleAcceptSuggestion(selectedSuggestion.id);
                  setOpenDialog(false);
                }}
              >
                Accept Suggestion
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default AutomatedSuggestions;
