import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Grid,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
  Avatar,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  PlayArrow as PlayIcon,
  GetApp as DownloadIcon,
  Quiz as QuizIcon,
  Assignment as AssignmentIcon,
  Link as LinkIcon,
  Description as DocumentIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon
} from '@mui/icons-material';
import { educationalResourceService } from '../../services/educationalResourceService';

const EducationalResources = () => {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selectedResource, setSelectedResource] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [bookmarkedResources, setBookmarkedResources] = useState(new Set());
  const [completedResources, setCompletedResources] = useState(new Set());

  useEffect(() => {
    loadResources();
  }, []);

  useEffect(() => {
    filterResources();
  }, [resources, searchTerm, filterType, filterCategory]);

  const loadResources = async () => {
    try {
      const data = await educationalResourceService.getAllResources();
      setResources(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading resources:', error);
      setLoading(false);
    }
  };

  const filterResources = () => {
    let filtered = resources;

    if (searchTerm) {
      filtered = filtered.filter(resource =>
        resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(resource => resource.type === filterType);
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(resource => resource.category === filterCategory);
    }

    setFilteredResources(filtered);
  };

  const handleResourceClick = (resource) => {
    setSelectedResource(resource);
    setOpenDialog(true);
  };

  const handleBookmark = (resourceId) => {
    const newBookmarks = new Set(bookmarkedResources);
    if (newBookmarks.has(resourceId)) {
      newBookmarks.delete(resourceId);
    } else {
      newBookmarks.add(resourceId);
    }
    setBookmarkedResources(newBookmarks);
  };

  const handleMarkComplete = (resourceId) => {
    const newCompleted = new Set(completedResources);
    if (newCompleted.has(resourceId)) {
      newCompleted.delete(resourceId);
    } else {
      newCompleted.add(resourceId);
    }
    setCompletedResources(newCompleted);
  };

  const getResourceIcon = (type) => {
    switch (type) {
      case 'VIDEO': return <PlayIcon />;
      case 'DOCUMENT': return <DocumentIcon />;
      case 'QUIZ': return <QuizIcon />;
      case 'ASSIGNMENT': return <AssignmentIcon />;
      case 'LINK': return <LinkIcon />;
      default: return <DocumentIcon />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'VIDEO': return 'error';
      case 'DOCUMENT': return 'primary';
      case 'QUIZ': return 'warning';
      case 'ASSIGNMENT': return 'success';
      case 'LINK': return 'info';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>Educational Resources</Typography>
        <LinearProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Educational Resources
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Access training materials, videos, documents, and interactive content to enhance your skills
      </Typography>

      {/* Search and Filters */}
      <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search resources..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 300 }}
        />
        
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Type</InputLabel>
          <Select
            value={filterType}
            label="Type"
            onChange={(e) => setFilterType(e.target.value)}
          >
            <MenuItem value="all">All Types</MenuItem>
            <MenuItem value="VIDEO">Videos</MenuItem>
            <MenuItem value="DOCUMENT">Documents</MenuItem>
            <MenuItem value="QUIZ">Quizzes</MenuItem>
            <MenuItem value="ASSIGNMENT">Assignments</MenuItem>
            <MenuItem value="LINK">Links</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={filterCategory}
            label="Category"
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <MenuItem value="all">All Categories</MenuItem>
            <MenuItem value="technical">Technical Skills</MenuItem>
            <MenuItem value="soft-skills">Soft Skills</MenuItem>
            <MenuItem value="industry">Industry Knowledge</MenuItem>
            <MenuItem value="tools">Tools & Software</MenuItem>
            <MenuItem value="career">Career Development</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Resources Grid */}
      <Grid container spacing={3}>
        {filteredResources.map((resource) => (
          <Grid item xs={12} sm={6} md={4} key={resource.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                position: 'relative',
                '&:hover': { boxShadow: 4 }
              }}
            >
              {completedResources.has(resource.id) && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    zIndex: 1
                  }}
                >
                  <Chip
                    label="Completed"
                    color="success"
                    size="small"
                    icon={<StarIcon />}
                  />
                </Box>
              )}

              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: `${getTypeColor(resource.type)}.main`, mr: 2 }}>
                    {getResourceIcon(resource.type)}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" component="h3" noWrap>
                      {resource.title}
                    </Typography>
                    <Chip
                      label={resource.type}
                      color={getTypeColor(resource.type)}
                      size="small"
                    />
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {resource.description}
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" color="text.secondary">
                    Duration: {resource.estimatedTime} | Difficulty: {resource.difficulty}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                  {resource.tags.slice(0, 3).map((tag, index) => (
                    <Chip
                      key={index}
                      label={tag}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                  {resource.tags.length > 3 && (
                    <Chip
                      label={`+${resource.tags.length - 3} more`}
                      size="small"
                      variant="outlined"
                    />
                  )}
                </Box>

                {resource.progress && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      Progress: {resource.progress}%
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={resource.progress} 
                      sx={{ mt: 0.5 }}
                    />
                  </Box>
                )}
              </CardContent>

              <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                <Button
                  variant="contained"
                  onClick={() => handleResourceClick(resource)}
                  startIcon={getResourceIcon(resource.type)}
                >
                  Access
                </Button>
                
                <Box>
                  <Tooltip title={bookmarkedResources.has(resource.id) ? "Remove bookmark" : "Bookmark"}>
                    <IconButton
                      onClick={() => handleBookmark(resource.id)}
                      color={bookmarkedResources.has(resource.id) ? "primary" : "default"}
                    >
                      {bookmarkedResources.has(resource.id) ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                    </IconButton>
                  </Tooltip>
                  
                  <Tooltip title={completedResources.has(resource.id) ? "Mark incomplete" : "Mark complete"}>
                    <IconButton
                      onClick={() => handleMarkComplete(resource.id)}
                      color={completedResources.has(resource.id) ? "warning" : "default"}
                    >
                      {completedResources.has(resource.id) ? <StarIcon /> : <StarBorderIcon />}
                    </IconButton>
                  </Tooltip>
                </Box>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredResources.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No resources found matching your criteria
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your search terms or filters
          </Typography>
        </Box>
      )}

      {/* Resource Detail Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
        fullWidth
      >
        {selectedResource && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: `${getTypeColor(selectedResource.type)}.main` }}>
                  {getResourceIcon(selectedResource.type)}
                </Avatar>
                <Box>
                  <Typography variant="h6">{selectedResource.title}</Typography>
                  <Chip
                    label={selectedResource.type}
                    color={getTypeColor(selectedResource.type)}
                    size="small"
                  />
                </Box>
              </Box>
            </DialogTitle>
            
            <DialogContent>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {selectedResource.description}
              </Typography>
              
              <Typography variant="subtitle2" gutterBottom>
                Learning Objectives:
              </Typography>
              <ul>
                {selectedResource.objectives?.map((objective, index) => (
                  <li key={index}>
                    <Typography variant="body2">{objective}</Typography>
                  </li>
                ))}
              </ul>
              
              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Duration: {selectedResource.estimatedTime} | 
                  Difficulty: {selectedResource.difficulty} | 
                  Category: {selectedResource.category}
                </Typography>
              </Box>
            </DialogContent>
            
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>
                Close
              </Button>
              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                onClick={() => window.open(selectedResource.url, '_blank')}
              >
                Open Resource
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default EducationalResources;
