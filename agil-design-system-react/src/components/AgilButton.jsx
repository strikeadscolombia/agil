import { Button as MuiButton, CircularProgress } from '@mui/material';

/**
 * AgilButton
 * variant: 'primary' | 'secondary' | 'ghost' | 'danger'
 * size: 'sm' | 'md' | 'lg'
 * fullWidth, loading, startIcon, endIcon, disabled
 */
const sizeMap = {
  sm: { padding: '7px 16px', fontSize: '13px' },
  md: { padding: '11px 22px', fontSize: '14px' },
  lg: { padding: '14px 28px', fontSize: '16px' },
};

const variantStyles = {
  primary: {
    background: 'linear-gradient(135deg, #C878E8 0%, #EAB0F5 100%)',
    color: '#1A1530',
    border: 'none',
    '&:hover': { background: 'linear-gradient(135deg, #B860D8 0%, #D890E0 100%)', boxShadow: '0 6px 24px rgba(200,120,232,0.4)' },
    '&:disabled': { opacity: 0.4, background: 'linear-gradient(135deg, #C878E8 0%, #EAB0F5 100%)' },
  },
  secondary: {
    background: '#2D2550',
    color: '#F0EEFF',
    border: '1px solid rgba(169,159,217,0.24)',
    '&:hover': { background: '#3D3370', borderColor: 'rgba(200,120,232,0.4)' },
  },
  ghost: {
    background: 'transparent',
    color: '#E4AAFF',
    border: '1px solid rgba(200,120,232,0.4)',
    '&:hover': { background: 'rgba(200,120,232,0.1)' },
  },
  danger: {
    background: 'rgba(240,86,86,0.12)',
    color: '#F05656',
    border: '1px solid rgba(240,86,86,0.3)',
    '&:hover': { background: 'rgba(240,86,86,0.2)' },
  },
};

export function AgilButton({ variant = 'primary', size = 'md', loading, children, startIcon, endIcon, fullWidth, disabled, onClick, sx = {} }) {
  return (
    <MuiButton
      onClick={onClick}
      disabled={disabled || loading}
      fullWidth={fullWidth}
      startIcon={loading ? null : startIcon}
      endIcon={loading ? null : endIcon}
      sx={{
        borderRadius: 'var(--radius-full)',
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        textTransform: 'none',
        boxShadow: 'none',
        transition: 'all 0.18s cubic-bezier(0.4,0,0.2,1)',
        '&:active': { transform: 'scale(0.98)' },
        ...sizeMap[size],
        ...variantStyles[variant],
        ...sx,
      }}
    >
      {loading ? <CircularProgress size={16} sx={{ color: 'inherit' }} /> : children}
    </MuiButton>
  );
}

/**
 * AgilActionButton — the trio on the dashboard (Cambiar / Retirar / Recargar)
 */
export function AgilActionButton({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        padding: '12px 20px',
        background: 'var(--surface-overlay)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        color: 'var(--text-secondary)',
        fontSize: '12px', fontWeight: 500, fontFamily: 'var(--font-sans)',
        cursor: 'pointer', transition: 'all 0.15s',
        minWidth: '80px',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-accent)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
    >
      <div style={{
        width: 36, height: 36, borderRadius: 'var(--radius-md)',
        background: 'var(--accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--accent-light)',
      }}>
        {icon}
      </div>
      {label}
    </button>
  );
}
