import { Avatar, AvatarGroup, Box, Tooltip, Typography } from '@mui/material';

export default function MemberAvatars({ users = [], maxVisible = 4, size = 40 }) {
  if (!users || users.length === 0) {
    return null;
  }

  const getUserInitials = (user) => {
    if (!user) return '?';
    const firstName = user.name || '';
    const lastName = user.lastName || '';
    if (firstName && lastName) {
      return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    }
    if (firstName) {
      return firstName.charAt(0).toUpperCase();
    }
    return '?';
  };

  const getUserFullName = (user) => {
    if (!user) return 'Unknown User';
    const firstName = user.name || '';
    const lastName = user.lastName || '';
    return `${firstName} ${lastName}`.trim() || 'Unknown User';
  };

  return (
    <AvatarGroup
      max={maxVisible}
      sx={{
        '& .MuiAvatar-root': {
          width: size,
          height: size,
          fontSize: size * 0.4,
          fontWeight: 600,
          border: '3px solid #FFFFFF',
          backgroundColor: '#CE7CDE',
          color: '#FFFFFF',
          cursor: 'default',
        },
        '& .MuiAvatarGroup-avatar': {
          backgroundColor: '#280A32',
          color: '#FFFFFF',
          fontSize: size * 0.35,
        },
      }}
    >
      {users.map((userItem, index) => {
        const user = userItem.user || userItem;
        const initials = getUserInitials(user);
        const fullName = getUserFullName(user);

        return (
          <Tooltip key={user.id || index} title={fullName} arrow>
            <Avatar
              alt={fullName}
              src={user.imageUrl}
              sx={{
                backgroundColor: user.imageUrl ? 'transparent' : undefined,
              }}
            >
              {!user.imageUrl && initials}
            </Avatar>
          </Tooltip>
        );
      })}
    </AvatarGroup>
  );
}
