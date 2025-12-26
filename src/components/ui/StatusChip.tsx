import React from 'react';
import { Chip } from '@mui/material';
import { getStatusColor } from '../../theme/theme';

interface StatusChipProps {
  statusId: number;
  statusName: string;
}

const StatusChip: React.FC<StatusChipProps> = React.memo(({ statusId, statusName }) => {
  const color = getStatusColor(statusId);
  
  return (
    <Chip
      label={statusName}
      size="small"
      sx={{
        backgroundColor: color,
        color: '#fff',
        fontWeight: 500,
        fontSize: '0.75rem',
      }}
    />
  );
});

StatusChip.displayName = 'StatusChip';

export default StatusChip;
