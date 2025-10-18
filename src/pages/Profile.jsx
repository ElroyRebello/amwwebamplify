import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Grid,
  Divider,
  Chip,
  Paper,
  Stack,
} from '@mui/material';
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Cake as CakeIcon,
  WorkOutline as WorkIcon,
  School as SchoolIcon,
  Favorite as FavoriteIcon,
  EmojiEvents as AchievementIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  const profileStats = [
    { label: 'Stories Created', value: '12', color: '#CE7CDE' },
    { label: 'Moments Captured', value: '145', color: '#E8B3E8' },
    { label: 'Collaborators', value: '8', color: '#B8A9D4' },
    { label: 'Total Views', value: '1,234', color: '#A0C4D9' },
  ];

  const interests = ['Photography', 'Travel', 'Writing', 'Music', 'Art', 'Reading'];

  const achievements = [
    { title: 'First Story', description: 'Created your first story', date: 'Jan 2024' },
    { title: 'Memory Keeper', description: 'Added 100+ moments', date: 'Mar 2024' },
    { title: 'Collaborator', description: 'Invited 5+ friends', date: 'Feb 2024' },
  ];

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      {/* Profile Header Card */}
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        }}
      >
        {/* Cover Photo */}
        <Box
          sx={{
            height: 200,
            background: 'linear-gradient(135deg, #CE7CDE 0%, #E8B3E8 50%, #B8A9D4 100%)',
            position: 'relative',
          }}
        />

        <CardContent sx={{ mt: -8, position: 'relative' }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'center', md: 'flex-start' }, gap: 3 }}>
            {/* Profile Avatar */}
            <Avatar
              sx={{
                width: 140,
                height: 140,
                border: '6px solid white',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                fontSize: '3rem',
                fontWeight: 700,
                backgroundColor: '#CE7CDE',
              }}
            >
              {user?.attributes?.['custom:firstName']?.charAt(0) || 'U'}
            </Avatar>

            {/* Profile Info */}
            <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' }, mt: { xs: 0, md: 6 } }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                {user?.attributes?.['custom:firstName'] || 'User'} {user?.attributes?.['custom:lastName'] || 'Name'}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                Memory Keeper & Storyteller
              </Typography>
              <Stack direction="row" spacing={1} sx={{ justifyContent: { xs: 'center', md: 'flex-start' }, flexWrap: 'wrap', gap: 1 }}>
                <Chip label="Active User" size="small" color="primary" />
                <Chip label="Premium Member" size="small" sx={{ backgroundColor: '#FFD700', color: '#000' }} />
                <Chip label="Early Adopter" size="small" variant="outlined" />
              </Stack>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {profileStats.map((stat, index) => (
          <Grid item xs={6} md={3} key={index}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                textAlign: 'center',
                background: `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}05 100%)`,
                border: `2px solid ${stat.color}30`,
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: `0 8px 24px ${stat.color}30`,
                },
              }}
            >
              <Typography variant="h3" sx={{ fontWeight: 700, color: stat.color, mb: 1 }}>
                {stat.value}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                {stat.label}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* About Section */}
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <WorkIcon sx={{ color: 'primary.main' }} />
                About
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, mb: 2 }}>
                Passionate about capturing and preserving life's precious moments. Love connecting with friends and family through shared stories and memories.
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Stack spacing={2}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <EmailIcon sx={{ color: 'primary.main' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Email
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {user?.attributes?.email || 'user@example.com'}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneIcon sx={{ color: 'primary.main' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Phone
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      +1 (555) 123-4567
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <LocationIcon sx={{ color: 'primary.main' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Location
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      San Francisco, CA
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <CakeIcon sx={{ color: 'primary.main' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Member Since
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      January 2024
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <AchievementIcon sx={{ color: '#FFD700' }} />
                Achievements
              </Typography>
              <Stack spacing={2}>
                {achievements.map((achievement, index) => (
                  <Paper
                    key={index}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        backgroundColor: '#FFD700',
                        color: '#000',
                      }}
                    >
                      <AchievementIcon />
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {achievement.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {achievement.description}
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                      {achievement.date}
                    </Typography>
                  </Paper>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          {/* Interests */}
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <FavoriteIcon sx={{ color: '#FF6B9D' }} />
                Interests
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {interests.map((interest, index) => (
                  <Chip
                    key={index}
                    label={interest}
                    sx={{
                      backgroundColor: '#CE7CDE20',
                      color: '#CE7CDE',
                      fontWeight: 500,
                      '&:hover': {
                        backgroundColor: '#CE7CDE30',
                      },
                    }}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>

          {/* Activity Summary */}
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Activity Summary
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      Profile Completion
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#CE7CDE' }}>
                      85%
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: '#E2E8F0',
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        width: '85%',
                        height: '100%',
                        backgroundColor: '#CE7CDE',
                        borderRadius: 4,
                      }}
                    />
                  </Box>
                </Box>

                <Divider />

                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Last Active
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    Today at 2:30 PM
                  </Typography>
                </Box>

                <Divider />

                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Account Status
                  </Typography>
                  <Chip
                    label="Active"
                    size="small"
                    sx={{
                      backgroundColor: '#10B981',
                      color: 'white',
                      fontWeight: 600,
                    }}
                  />
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
