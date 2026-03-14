import { TextField, Select, MenuItem, FormControl, InputLabel, Box, Typography } from '@mui/material';

/**
 * AgilInput — standard text field
 */
export function AgilInput({ label, placeholder, value, onChange, type = 'text', error, helperText, startAdornment, endAdornment, fullWidth = true, sx = {} }) {
  return (
    <TextField
      label={label}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      type={type}
      error={error}
      helperText={helperText}
      fullWidth={fullWidth}
      variant="outlined"
      InputProps={{ startAdornment, endAdornment }}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 'var(--radius-md)',
          background: 'var(--surface-overlay)',
          fontFamily: 'var(--font-sans)',
          '& fieldset': { borderColor: 'var(--border-default)' },
          '&:hover fieldset': { borderColor: 'var(--border-accent)' },
          '&.Mui-focused fieldset': { borderColor: 'var(--accent)' },
          '&.Mui-error fieldset': { borderColor: 'var(--danger)' },
        },
        '& .MuiInputLabel-root': { color: 'var(--text-secondary)' },
        '& .MuiInputLabel-root.Mui-focused': { color: 'var(--accent-light)' },
        '& .MuiInputBase-input': { color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' },
        '& .MuiFormHelperText-root': { fontFamily: 'var(--font-sans)' },
        '& .MuiFormHelperText-root.Mui-error': { color: 'var(--danger)' },
        ...sx,
      }}
    />
  );
}

/**
 * AgilSelect — dropdown select
 */
export function AgilSelect({ label, value, onChange, options = [], fullWidth = true, sx = {} }) {
  return (
    <FormControl fullWidth={fullWidth} sx={sx}>
      <InputLabel sx={{ color: 'var(--text-secondary)', '&.Mui-focused': { color: 'var(--accent-light)' } }}>
        {label}
      </InputLabel>
      <Select
        value={value}
        onChange={onChange}
        label={label}
        sx={{
          borderRadius: 'var(--radius-md)',
          background: 'var(--surface-overlay)',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-sans)',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border-default)' },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border-accent)' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--accent)' },
          '& .MuiSelect-icon': { color: 'var(--text-muted)' },
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              background: 'var(--surface-raised)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-md)',
              '& .MuiMenuItem-root': {
                fontFamily: 'var(--font-sans)',
                color: 'var(--text-primary)',
                '&:hover': { background: 'var(--surface-overlay)' },
                '&.Mui-selected': { background: 'rgba(200,120,232,0.15)' },
              },
            },
          },
        }}
      >
        {options.map(opt => (
          <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

/**
 * AgilAmountInput — large currency amount input
 */
export function AgilAmountInput({ value, onChange, currency = 'USD', subLabel, label }) {
  return (
    <Box>
      {label && <Typography sx={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', mb: 1 }}>{label}</Typography>}
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
        <input
          value={value}
          onChange={onChange}
          style={{
            fontSize: '32px', fontWeight: 700, fontFamily: 'var(--font-mono)',
            background: 'transparent', border: 'none',
            borderBottom: '2px solid var(--border-default)',
            color: 'var(--text-primary)', outline: 'none', width: '100%',
            padding: '8px 0', letterSpacing: '-0.5px',
            transition: 'border-color 0.15s',
          }}
          onFocus={e => e.target.style.borderBottomColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderBottomColor = 'var(--border-default)'}
          placeholder="0"
        />
        <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '16px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          {currency}
        </Typography>
      </Box>
      {subLabel && (
        <Typography sx={{ fontSize: '12px', color: 'var(--text-muted)', mt: 0.5 }}>{subLabel}</Typography>
      )}
    </Box>
  );
}
