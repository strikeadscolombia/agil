import { Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import WarningIcon from '@mui/icons-material/Warning';
import InfoIcon from '@mui/icons-material/Info';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const variantConfig = {
  success: { bg: 'rgba(52,201,123,0.12)', color: '#34C97B', border: 'rgba(52,201,123,0.25)', icon: <CheckCircleIcon sx={{ fontSize: 14 }} /> },
  danger:  { bg: 'rgba(240,86,86,0.12)',  color: '#F05656', border: 'rgba(240,86,86,0.25)',  icon: <CancelIcon sx={{ fontSize: 14 }} /> },
  warning: { bg: 'rgba(240,160,48,0.12)', color: '#F0A030', border: 'rgba(240,160,48,0.25)',icon: <WarningIcon sx={{ fontSize: 14 }} /> },
  info:    { bg: 'rgba(74,171,224,0.12)', color: '#4AABE0', border: 'rgba(74,171,224,0.25)',icon: <InfoIcon sx={{ fontSize: 14 }} /> },
  accent:  { bg: 'rgba(200,120,232,0.25)',color: '#E4AAFF', border: 'rgba(200,120,232,0.4)', icon: <FiberManualRecordIcon sx={{ fontSize: 8 }} /> },
  neutral: { bg: 'rgba(45,37,80,1)',      color: '#A99FD9', border: 'rgba(169,159,217,0.24)',icon: null },
};

/**
 * AgilBadge
 * variant: 'success' | 'danger' | 'warning' | 'info' | 'accent' | 'neutral'
 * showDot: boolean — show colored dot instead of icon
 * label: string
 */
export function AgilBadge({ variant = 'neutral', label, showDot = true, icon, sx = {} }) {
  const cfg = variantConfig[variant];
  const displayIcon = icon || (showDot ? <FiberManualRecordIcon sx={{ fontSize: 8, color: cfg.color }} /> : cfg.icon);

  return (
    <Chip
      size="small"
      icon={displayIcon}
      label={label}
      sx={{
        background: cfg.bg,
        color: cfg.color,
        border: `1px solid ${cfg.border}`,
        borderRadius: 'var(--radius-full)',
        fontSize: '12px',
        fontWeight: 500,
        fontFamily: 'var(--font-sans)',
        height: '24px',
        '& .MuiChip-icon': { color: cfg.color, marginLeft: '8px' },
        '& .MuiChip-label': { paddingLeft: '4px', paddingRight: '10px' },
        ...sx,
      }}
    />
  );
}
