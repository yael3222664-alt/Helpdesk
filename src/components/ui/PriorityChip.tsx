import React from 'react';
import { Chip } from '@mui/material';
import { getPriorityColor } from '../../theme/theme';

interface PriorityChipProps {
  priorityId: number;
  priorityName: string;
}

const PriorityChip: React.FC<PriorityChipProps> = React.memo(({ priorityId, priorityName }) => {
  const color = getPriorityColor(priorityId);
  
  return (
    <Chip
      label={priorityName}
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

PriorityChip.displayName = 'PriorityChip';

export default PriorityChip;
