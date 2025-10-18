import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Menu,
  MenuItem,
  Badge,
  useTheme,
  useMediaQuery,
  Divider,
  Paper,
  BottomNavigation,
  BottomNavigationAction,
  Fab,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Book as BookIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
  Add as AddIcon,
  Search as SearchIcon,
  Home as HomeIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import CreateStoryDialog from '../dialogs/CreateStoryDialog';

const drawerWidth = 280;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
  { text: 'My Stories', icon: <BookIcon />, path: '/stories' },
  { text: 'Profile', icon: <PersonIcon />, path: '/profile' },
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [bottomNavValue, setBottomNavValue] = useState(0);
  const [createStoryOpen, setCreateStoryOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, signOut } = useAuth();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/signin');
    handleMenuClose();
  };

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const handleBottomNavChange = (event, newValue) => {
    setBottomNavValue(newValue);
    const paths = ['/', null, '/notifications'];
    if (paths[newValue]) {
      navigate(paths[newValue]);
    }
  };

  const handleStoryCreated = (newStory) => {
    setCreateStoryOpen(false);
    navigate(`/story/${newStory.id}`);
  };

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo Section */}
      <Box
        onClick={() => handleNavigation('/')}
        sx={{
          p: 2.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
          mb: 2,
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            backgroundColor: 'rgba(40, 10, 50, 0.02)',
            '& img': {
              transform: 'scale(1.02)',
            }
          }
        }}
      >
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          width: '100%',
          justifyContent: 'center'
        }}>
          <img
            src="/logo.png"
            alt="A Moment With"
            style={{
              height: '48px',
              width: 'auto',
              maxWidth: '100%',
              objectFit: 'contain',
              transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
            }}
          />
        </Box>
      </Box>

      {/* Navigation Menu */}
      <List sx={{ flex: 1, px: 2 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                sx={{
                  borderRadius: 2,
                  minHeight: 48,
                  backgroundColor: isActive ? 'primary.main' : 'transparent',
                  color: isActive ? 'white' : 'text.primary',
                  '&:hover': {
                    backgroundColor: isActive ? 'secondary.main' : 'rgba(40, 10, 50, 0.08)',
                    color: isActive ? 'primary.main' : 'text.primary',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? 'white' : 'primary.main',
                    minWidth: 44,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '0.95rem',
                    }
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Bottom Section */}
      <Box sx={{ p: 2 }}>
        <Divider sx={{ mb: 2 }} />
        <ListItemButton
          onClick={handleSignOut}
          sx={{
            borderRadius: 2,
            color: 'primary.main',
            '&:hover': {
              backgroundColor: 'rgba(40, 10, 50, 0.08)',
            },
          }}
        >
          <ListItemIcon sx={{ color: 'primary.main', minWidth: 44 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Sign Out"
            sx={{
              '& .MuiListItemText-primary': {
                fontWeight: 500,
                fontSize: '0.95rem',
              }
            }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F8FAFC' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          backgroundColor: 'white',
          borderBottom: '1px solid #E2E8F0',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="primary"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

            <Typography
              variant="h6"
              sx={{
                color: 'text.primary',
                fontWeight: 600,
                display: { xs: 'none', sm: 'block' },
              }}
            >
              {menuItems.find(item => item.path === location.pathname)?.text || 'A Moment With'}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton color="primary" sx={{ mr: 1 }}>
              <SearchIcon />
            </IconButton>

            <IconButton color="primary">
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            <IconButton
              onClick={handleMenuOpen}
              sx={{ ml: 1 }}
            >
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  backgroundColor: 'primary.main',
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                {user?.attributes?.['custom:firstName']?.charAt(0) || 'U'}
              </Avatar>
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem onClick={handleSignOut} sx={{ color: 'primary.main' }}>
                <LogoutIcon sx={{ mr: 2, color: 'primary.main' }} /> Sign Out
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Navigation Drawer */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              border: 'none',
              boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              border: 'none',
              boxShadow: '4px 0 20px rgba(0,0,0,0.08)',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          backgroundColor: '#F8FAFC',
          pb: { xs: 8, md: 0 },
        }}
      >
        <Toolbar />
        <Box sx={{ p: 3 }}>
          <Outlet />
        </Box>
      </Box>

      {/* Bottom Navigation for Mobile */}
      {isMobile && (
        <>
          <Paper
            sx={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 1200,
              borderTop: '1px solid #E2E8F0',
            }}
            elevation={8}
          >
            <BottomNavigation
              value={bottomNavValue}
              onChange={handleBottomNavChange}
              showLabels
              sx={{
                height: 64,
                '& .MuiBottomNavigationAction-root': {
                  color: '#B5B5B5',
                  minWidth: 'auto',
                  padding: '6px 12px',
                  '&.Mui-selected': {
                    color: '#CE7CDE',
                  },
                },
              }}
            >
              <BottomNavigationAction
                label="Home"
                icon={<HomeIcon />}
              />
              <BottomNavigationAction
                label=""
                icon={null}
                disabled
                sx={{ pointerEvents: 'none' }}
              />
              <BottomNavigationAction
                label="Notifications"
                icon={
                  <Badge badgeContent={3} color="error">
                    <NotificationsIcon />
                  </Badge>
                }
              />
            </BottomNavigation>
          </Paper>
          <Fab
            color="primary"
            aria-label="add story"
            onClick={() => setCreateStoryOpen(true)}
            sx={{
              position: 'fixed',
              bottom: 32,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 1300,
              width: 56,
              height: 56,
              backgroundColor: '#CE7CDE',
              boxShadow: '0 8px 24px rgba(206, 124, 222, 0.4)',
              '&:hover': {
                backgroundColor: '#E8B3E8',
                boxShadow: '0 12px 32px rgba(206, 124, 222, 0.5)',
              },
            }}
          >
            <AddIcon sx={{ fontSize: 28 }} />
          </Fab>
        </>
      )}

      {/* Create Story Dialog */}
      <CreateStoryDialog
        open={createStoryOpen}
        onClose={() => setCreateStoryOpen(false)}
        onStoryCreated={handleStoryCreated}
      />
    </Box>
  );
}