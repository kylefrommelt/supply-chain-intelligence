import React from 'react';
import { Typography, Box } from '@mui/material';

const Shipments: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Shipment Tracking
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Shipment tracking interface would be implemented here.
      </Typography>
    </Box>
  );
};

export default Shipments;
