import { Box, Typography } from '@mui/material';

export function AgilInput({ label, placeholder, value, onChange, type = 'text', error, helperText, startIcon, endIcon, fullWidth = true, disabled, sx = {} }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px', width: fullWidth ? '100%' : 'auto', ...sx }}>
      {label && (
        <Typography sx={{ fontSize: '13px', fontWeight: 500, color: error ? 'var(--danger)' : 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>
          {label}
        </Typography>
      )}
      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {startIcon && (
          <Box sx={{ position: 'absolute', left: '14px', display: 'flex', alignItems: 'center', color: error ? 'var(--danger)' : 'var(--text-muted)', pointerEvents: 'none', zIndex: 1 }}>
            {startIcon}
          </Box>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          style={{
            width: '100%',
            padding: startIcon ? '12px 14px 12px 44px' : '12px 14px',
            background: 'var(--surface-overlay)',
            border: `1.5px solid ${error ? 'var(--danger)' : 'var(--border-default)'}`,
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-sans)',
            fontSize: '15px',
            outline: 'none',
            transition: 'border-color 0.15s, box-shadow 0.15s',
            opacity: disabled ? 0.5 : 1,
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px var(--accent-glow)'; }}
          onBlur={e => { e.target.style.borderColor = error ? 'var(--danger)' : 'var(--border-default)'; e.target.style.boxShadow = 'none'; }}
        />
      </Box>
      {helperText && (
        <Typography sx={{ fontSize: '12px', color: error ? 'var(--danger)' : 'var(--text-muted)', fontFamily: 'var(--font-sans)' }}>
          {helperText}
        </Typography>
      )}
    </Box>
  );
}

export function AgilSelect({ label, value, onChange, options = [], fullWidth = true, sx = {} }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px', width: fullWidth ? '100%' : 'auto', ...sx }}>
      {label && (
        <Typography sx={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>
          {label}
        </Typography>
      )}
      <Box sx={{ position: 'relative' }}>
        <select value={value} onChange={onChange}
          style={{ width: '100%', padding: '12px 40px 12px 14px', background: 'var(--surface-overlay)', border: '1.5px solid var(--border-default)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)', fontSize: '15px', outline: 'none', appearance: 'none', cursor: 'pointer' }}
          onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px var(--accent-glow)'; }}
          onBlur={e => { e.target.style.borderColor = 'var(--border-default)'; e.target.style.boxShadow = 'none'; }}
        >
          {options.map(opt => <option key={opt.value} value={opt.value} style={{ background: 'var(--surface-raised)' }}>{opt.label}</option>)}
        </select>
        <Box sx={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }}>▾</Box>
      </Box>
    </Box>
  );
}

export function AgilAmountInput({ value, onChange, currency = 'USD', subLabel, label }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && <Typography sx={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>{label}</Typography>}
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
        <input value={value} onChange={onChange}
          style={{ fontSize: '32px', fontWeight: 700, fontFamily: 'var(--font-mono)', background: 'transparent', border: 'none', borderBottom: '2px solid var(--border-default)', color: 'var(--text-primary)', outline: 'none', width: '100%', padding: '8px 0', letterSpacing: '-0.5px', transition: 'border-color 0.15s' }}
          onFocus={e => e.target.style.borderBottomColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderBottomColor = 'var(--border-default)'}
          placeholder="0"
        />
        <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '16px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{currency}</Typography>
      </Box>
      {subLabel && <Typography sx={{ fontSize: '12px', color: 'var(--text-muted)' }}>{subLabel}</Typography>}
    </Box>
  );
}
