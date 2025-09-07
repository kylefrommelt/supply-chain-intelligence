import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Box,
  Chip,
  IconButton,
} from '@mui/material';
import { Close, Warning, Info, Error } from '@mui/icons-material';
import { RiskAlert } from '../types';

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
  notifications: RiskAlert[];
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({
  open,
  onClose,
  notifications,
}) => {
  const getIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <Error color="error" />;
      case 'high':
        return <Warning color="warning" />;
      default:
        return <Info color="info" />;
    }
  };

  const getColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDrawer-paper': { width: 400 } }}
    >
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Risk Alerts</Typography>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>
      </Box>
      
      <List>
        {notifications.length === 0 ? (
          <ListItem>
            <ListItemText primary="No new alerts" />
          </ListItem>
        ) : (
          notifications.map((alert) => (
            <ListItem key={alert.id} divider>
              <ListItemIcon>
                {getIcon(alert.severity)}
              </ListItemIcon>
              <ListItemText
                primary={alert.title}
                secondary={
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {alert.description}
                    </Typography>
                    <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                      <Chip
                        label={alert.severity}
                        size="small"
                        color={getColor(alert.severity) as any}
                      />
                      <Chip
                        label={alert.supplierName}
                        size="small"
                        variant="outlined"
                      />
                    </Box>
                  </Box>
                }
              />
            </ListItem>
          ))
        )}
      </List>
    </Drawer>
  );
};

export default NotificationPanel;
