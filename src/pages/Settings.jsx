import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Paper,
  Stack,
  Switch,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Security as SecurityIcon,
  Palette as PaletteIcon,
  Language as LanguageIcon,
  Storage as StorageIcon,
  Lock as LockIcon,
  Visibility as VisibilityIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Shield as ShieldIcon,
  Fingerprint as FingerprintIcon,
  Cloud as CloudIcon,
  Download as DownloadIcon,
  Delete as DeleteIcon,
  Info as InfoIcon,
} from '@mui/icons-material';

export default function Settings() {
  const notificationSettings = [
    { label: 'Email Notifications', description: 'Receive updates via email', checked: true },
    { label: 'Push Notifications', description: 'Get mobile push notifications', checked: true },
    { label: 'Story Updates', description: 'Notify when stories are updated', checked: false },
    { label: 'New Collaborators', description: 'Alert when added to stories', checked: true },
    { label: 'Weekly Summary', description: 'Receive weekly activity digest', checked: false },
  ];

  const privacySettings = [
    { label: 'Profile Visibility', description: 'Make your profile visible to others', checked: true },
    { label: 'Story Discovery', description: 'Allow stories to be discovered', checked: false },
    { label: 'Activity Status', description: 'Show when you are online', checked: true },
    { label: 'Read Receipts', description: 'Let others see when you view', checked: false },
  ];

  const storageInfo = [
    { label: 'Photos', used: '2.4 GB', color: '#CE7CDE' },
    { label: 'Videos', used: '1.8 GB', color: '#E8B3E8' },
    { label: 'Documents', used: '0.3 GB', color: '#B8A9D4' },
    { label: 'Other', used: '0.1 GB', color: '#A0C4D9' },
  ];

  const totalUsed = 4.6;
  const totalAvailable = 15;
  const usagePercent = (totalUsed / totalAvailable) * 100;

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your account preferences and settings
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Notifications */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ backgroundColor: '#CE7CDE20', color: '#CE7CDE' }}>
                  <NotificationsIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Notifications
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Configure notification preferences
                  </Typography>
                </Box>
              </Box>

              <Stack spacing={2}>
                {notificationSettings.map((setting, index) => (
                  <Box key={index}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 0.5 }}>
                          {setting.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {setting.description}
                        </Typography>
                      </Box>
                      <Switch
                        checked={setting.checked}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: '#CE7CDE',
                          },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: '#CE7CDE',
                          },
                        }}
                      />
                    </Box>
                    {index < notificationSettings.length - 1 && <Divider sx={{ mt: 2 }} />}
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Privacy & Security */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ backgroundColor: '#10B98120', color: '#10B981' }}>
                  <SecurityIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Privacy & Security
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage privacy settings
                  </Typography>
                </Box>
              </Box>

              <Stack spacing={2}>
                {privacySettings.map((setting, index) => (
                  <Box key={index}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 0.5 }}>
                          {setting.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {setting.description}
                        </Typography>
                      </Box>
                      <Switch
                        checked={setting.checked}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: '#10B981',
                          },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: '#10B981',
                          },
                        }}
                      />
                    </Box>
                    {index < privacySettings.length - 1 && <Divider sx={{ mt: 2 }} />}
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Account Settings */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ backgroundColor: '#3B82F620', color: '#3B82F6' }}>
                  <ShieldIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Account Security
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Security and authentication options
                  </Typography>
                </Box>
              </Box>

              <List sx={{ width: '100%' }}>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <LockIcon sx={{ color: '#3B82F6' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Change Password"
                    secondary="Last changed 30 days ago"
                  />
                  <ListItemSecondaryAction>
                    <Chip label="Strong" size="small" sx={{ backgroundColor: '#10B981', color: 'white' }} />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider />

                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <FingerprintIcon sx={{ color: '#3B82F6' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Two-Factor Authentication"
                    secondary="Add extra security to your account"
                  />
                  <ListItemSecondaryAction>
                    <Chip label="Enabled" size="small" sx={{ backgroundColor: '#10B981', color: 'white' }} />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider />

                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <EmailIcon sx={{ color: '#3B82F6' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Email Verification"
                    secondary="Your email is verified"
                  />
                  <ListItemSecondaryAction>
                    <Chip label="Verified" size="small" sx={{ backgroundColor: '#10B981', color: 'white' }} />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider />

                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <PhoneIcon sx={{ color: '#3B82F6' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Phone Number"
                    secondary="Add a phone number for recovery"
                  />
                  <ListItemSecondaryAction>
                    <Chip label="Not Added" size="small" variant="outlined" />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Storage */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ backgroundColor: '#F59E0B20', color: '#F59E0B' }}>
                  <StorageIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Storage
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage your storage usage
                  </Typography>
                </Box>
              </Box>

              {/* Storage Usage Bar */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Storage Used
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {totalUsed} GB of {totalAvailable} GB
                  </Typography>
                </Box>
                <Box
                  sx={{
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: '#E2E8F0',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      width: `${usagePercent}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #CE7CDE 0%, #E8B3E8 100%)',
                      borderRadius: 6,
                    }}
                  />
                </Box>
              </Box>

              {/* Storage Breakdown */}
              <Stack spacing={1.5}>
                {storageInfo.map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      p: 1.5,
                      borderRadius: 2,
                      backgroundColor: '#F8FAFC',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          backgroundColor: item.color,
                        }}
                      />
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {item.label}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {item.used}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Appearance */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ backgroundColor: '#8B5CF620', color: '#8B5CF6' }}>
                  <PaletteIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Appearance
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Customize your experience
                  </Typography>
                </Box>
              </Box>

              <List sx={{ width: '100%' }}>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <PaletteIcon sx={{ color: '#8B5CF6' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Theme"
                    secondary="Choose your preferred theme"
                  />
                  <ListItemSecondaryAction>
                    <Chip label="Light" size="small" variant="outlined" />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider />

                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <LanguageIcon sx={{ color: '#8B5CF6' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Language"
                    secondary="Select your language"
                  />
                  <ListItemSecondaryAction>
                    <Chip label="English" size="small" variant="outlined" />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Data & Privacy */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ backgroundColor: '#EF444420', color: '#EF4444' }}>
                  <CloudIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Data & Privacy
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage your data
                  </Typography>
                </Box>
              </Box>

              <List sx={{ width: '100%' }}>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <DownloadIcon sx={{ color: '#3B82F6' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Download Your Data"
                    secondary="Get a copy of your information"
                  />
                </ListItem>

                <Divider />

                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <InfoIcon sx={{ color: '#F59E0B' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Privacy Policy"
                    secondary="Review our privacy practices"
                  />
                </ListItem>

                <Divider />

                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <DeleteIcon sx={{ color: '#EF4444' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Delete Account"
                    secondary="Permanently delete your account"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Info Banner */}
      <Paper
        sx={{
          mt: 3,
          p: 2,
          borderRadius: 2,
          backgroundColor: '#EFF6FF',
          border: '1px solid #BFDBFE',
        }}
      >
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <InfoIcon sx={{ color: '#3B82F6' }} />
          <Typography variant="body2" color="text.secondary">
            These are static preview settings. Actual functionality will be implemented in future updates.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
