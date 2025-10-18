import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Radio,
  RadioGroup,
  FormControlLabel,
  Alert,
  CircularProgress,
  IconButton,
  Chip,
  Divider,
} from '@mui/material';
import {
  Close as CloseIcon,
  AutoStories as TemplateIcon,
  FamilyRestroom as FamilyIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  FlightTakeoff as TravelIcon,
  Favorite as LoveIcon,
  Sports as SportsIcon,
  MenuBook as BookIcon,
  Timeline as TimelineIcon,
} from '@mui/icons-material';
import { StoryService } from '../../services/storyService';

const CHAPTER_TEMPLATES = {
  family: {
    name: 'Family Story',
    description: 'Perfect for documenting family memories, milestones, and gatherings',
    icon: FamilyIcon,
    color: '#FF6B35',
    chapters: [
      { title: 'Early Years', description: 'Childhood memories and first steps' },
      { title: 'Growing Up', description: 'School years and teenage adventures' },
      { title: 'Family Traditions', description: 'Holiday celebrations and customs' },
      { title: 'Milestones', description: 'Graduations, weddings, and achievements' },
      { title: 'Generations', description: 'Stories passed down through time' },
    ]
  },
  education: {
    name: 'Education Journey',
    description: 'Document learning experiences from school to professional development',
    icon: SchoolIcon,
    color: '#4338CA',
    chapters: [
      { title: 'Elementary School', description: 'First learning experiences' },
      { title: 'High School Years', description: 'Teenage growth and discovery' },
      { title: 'College Life', description: 'Higher education and independence' },
      { title: 'Skills & Courses', description: 'Professional development and training' },
      { title: 'Teaching Others', description: 'Sharing knowledge and mentoring' },
    ]
  },
  career: {
    name: 'Career Path',
    description: 'Chronicle professional growth, achievements, and work experiences',
    icon: WorkIcon,
    color: '#059669',
    chapters: [
      { title: 'First Job', description: 'Starting the professional journey' },
      { title: 'Career Growth', description: 'Promotions and new opportunities' },
      { title: 'Major Projects', description: 'Significant work accomplishments' },
      { title: 'Leadership', description: 'Managing teams and leading initiatives' },
      { title: 'Industry Impact', description: 'Contributing to the field' },
    ]
  },
  travel: {
    name: 'Travel Adventures',
    description: 'Capture journeys, destinations, and cultural experiences',
    icon: TravelIcon,
    color: '#DC2626',
    chapters: [
      { title: 'Local Explorations', description: 'Discovering nearby places' },
      { title: 'National Adventures', description: 'Exploring the home country' },
      { title: 'International Journeys', description: 'Crossing borders and cultures' },
      { title: 'Cultural Experiences', description: 'Local customs and traditions' },
      { title: 'Travel Wisdom', description: 'Lessons learned on the road' },
    ]
  },
  relationship: {
    name: 'Love Story',
    description: 'Document romantic relationships, dating, and partnerships',
    icon: LoveIcon,
    color: '#EC4899',
    chapters: [
      { title: 'How We Met', description: 'The beginning of our story' },
      { title: 'First Dates', description: 'Getting to know each other' },
      { title: 'Special Moments', description: 'Memorable experiences together' },
      { title: 'Challenges & Growth', description: 'Overcoming obstacles together' },
      { title: 'Future Dreams', description: 'Plans and aspirations as a couple' },
    ]
  },
  hobby: {
    name: 'Hobby & Interests',
    description: 'Track progress and passion in hobbies, sports, or creative pursuits',
    icon: SportsIcon,
    color: '#7C3AED',
    chapters: [
      { title: 'Getting Started', description: 'First steps and initial interest' },
      { title: 'Learning Phase', description: 'Skill development and practice' },
      { title: 'Major Achievements', description: 'Milestones and accomplishments' },
      { title: 'Community', description: 'Meeting others with similar interests' },
      { title: 'Mastery & Teaching', description: 'Advanced skills and sharing knowledge' },
    ]
  },
  custom: {
    name: 'Custom Template',
    description: 'Create your own chapter structure',
    icon: BookIcon,
    color: '#6B7280',
    chapters: [
      { title: 'Chapter 1', description: 'First chapter of your story' },
      { title: 'Chapter 2', description: 'Second chapter of your story' },
      { title: 'Chapter 3', description: 'Third chapter of your story' },
    ]
  }
};

export default function ChapterTemplateDialog({
  open,
  onClose,
  storyId,
  currentChapterCount,
  onChaptersCreated
}) {
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTemplateSelect = (templateKey) => {
    setSelectedTemplate(templateKey);
    setError('');
  };

  const handleApplyTemplate = async () => {
    if (!selectedTemplate) {
      setError('Please select a template');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const template = CHAPTER_TEMPLATES[selectedTemplate];
      const chaptersToCreate = template.chapters.map((chapter, index) => ({
        title: chapter.title,
        description: chapter.description,
        order: currentChapterCount + index + 1,
      }));

      // Create chapters sequentially to maintain order
      const createdChapters = [];
      for (const chapterData of chaptersToCreate) {
        const result = await StoryService.createChapter(storyId, chapterData);
        if (result.success) {
          createdChapters.push(result.chapter);
        } else {
          throw new Error(result.error || 'Failed to create chapter');
        }
      }

      onChaptersCreated(createdChapters);
      handleClose();
    } catch (error) {
      console.error('Error applying template:', error);
      setError(error.message || 'Failed to apply template');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSelectedTemplate('');
    setError('');
    setLoading(false);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 1,
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <TemplateIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Chapter Templates
          </Typography>
        </Box>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 0 }}>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Choose a template to quickly set up chapters for your story. You can always customize them later.
        </Typography>

        <RadioGroup
          value={selectedTemplate}
          onChange={(e) => handleTemplateSelect(e.target.value)}
        >
          <Grid container spacing={3}>
            {Object.entries(CHAPTER_TEMPLATES).map(([key, template]) => {
              const IconComponent = template.icon;
              const isSelected = selectedTemplate === key;

              return (
                <Grid item xs={12} sm={6} md={4} key={key}>
                  <Card
                    elevation={0}
                    sx={{
                      cursor: 'pointer',
                      border: '2px solid',
                      borderColor: isSelected ? template.color : '#E2E8F0',
                      borderRadius: 3,
                      transition: 'all 0.3s ease',
                      transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                      boxShadow: isSelected
                        ? `0 8px 32px ${template.color}30`
                        : '0 4px 12px rgba(0,0,0,0.05)',
                      '&:hover': {
                        borderColor: template.color,
                        transform: 'scale(1.02)',
                        boxShadow: `0 8px 32px ${template.color}20`,
                      },
                    }}
                    onClick={() => handleTemplateSelect(key)}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Box
                          sx={{
                            p: 1.5,
                            borderRadius: 2,
                            backgroundColor: `${template.color}15`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <IconComponent sx={{ color: template.color, fontSize: 24 }} />
                        </Box>
                        <FormControlLabel
                          value={key}
                          control={<Radio sx={{ color: template.color }} />}
                          label={
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              {template.name}
                            </Typography>
                          }
                          sx={{ flex: 1, m: 0 }}
                        />
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {template.description}
                      </Typography>

                      <Divider sx={{ my: 2 }} />

                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          CHAPTERS INCLUDED:
                        </Typography>
                        <Box sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                          {template.chapters.slice(0, 3).map((chapter, index) => (
                            <Typography
                              key={index}
                              variant="caption"
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                color: 'text.secondary',
                              }}
                            >
                              <TimelineIcon sx={{ fontSize: 12 }} />
                              {chapter.title}
                            </Typography>
                          ))}
                          {template.chapters.length > 3 && (
                            <Typography variant="caption" color="text.secondary">
                              + {template.chapters.length - 3} more chapters
                            </Typography>
                          )}
                        </Box>
                      </Box>

                      <Chip
                        label={`${template.chapters.length} chapters`}
                        size="small"
                        sx={{
                          mt: 2,
                          backgroundColor: `${template.color}15`,
                          color: template.color,
                          fontWeight: 600,
                        }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </RadioGroup>

        {/* Template Preview */}
        {selectedTemplate && (
          <Box sx={{ mt: 4, p: 3, borderRadius: 3, backgroundColor: 'background.default' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Template Preview: {CHAPTER_TEMPLATES[selectedTemplate].name}
            </Typography>
            <Grid container spacing={2}>
              {CHAPTER_TEMPLATES[selectedTemplate].chapters.map((chapter, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card elevation={0} sx={{ border: '1px solid #E2E8F0', borderRadius: 2 }}>
                    <CardContent sx={{ p: 2 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        {chapter.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {chapter.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 2 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          sx={{ borderRadius: 2, textTransform: 'none', px: 3 }}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          onClick={handleApplyTemplate}
          variant="contained"
          disabled={!selectedTemplate || loading}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            px: 3,
            background: selectedTemplate
              ? `linear-gradient(135deg, ${CHAPTER_TEMPLATES[selectedTemplate]?.color || '#6B46C1'} 0%, ${CHAPTER_TEMPLATES[selectedTemplate]?.color || '#9333EA'}90 100%)`
              : 'linear-gradient(135deg, #6B46C1 0%, #9333EA 100%)',
            '&:hover': {
              background: selectedTemplate
                ? `linear-gradient(135deg, ${CHAPTER_TEMPLATES[selectedTemplate]?.color || '#5B21B6'} 0%, ${CHAPTER_TEMPLATES[selectedTemplate]?.color || '#7C3AED'}90 100%)`
                : 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 100%)',
            },
          }}
        >
          {loading ? (
            <>
              <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
              Creating Chapters...
            </>
          ) : (
            `Apply Template (${selectedTemplate ? CHAPTER_TEMPLATES[selectedTemplate].chapters.length : 0} chapters)`
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}