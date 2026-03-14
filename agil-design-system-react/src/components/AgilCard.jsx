import { Box, Typography } from '@mui/material';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AddIcon from '@mui/icons-material/Add';
import { AgilActionButton } from './AgilButton';

/**
 * AgilCard — base surface card
 */
export function AgilCard({ children, sx = {}, glass = false }) {
  return (
    <Box sx={{
      background: glass ? 'rgba(45,37,80,0.6)' : 'var(--surface-raised)',
      backdropFilter: glass ? 'blur(12px)' : 'none',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
      ...sx,
    }}>
      {children}
    </Box>
  );
}

/**
 * AgilBalanceCard — main dashboard balance display
 */
export function AgilBalanceCard({ currency = 'USD', amount = '500', subAmount = '~2.000.000 COP', accountNumber = '42103088421', onCambiar, onRetirar, onRecargar }) {
  return (
    <AgilCard sx={{
      '&::before': {
        content: '""', position: 'absolute', top: -40, right: -40,
        width: 120, height: 120, background: 'rgba(200,120,232,0.2)',
        borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none',
      },
    }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="body2" sx={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
          Balance {currency}
        </Typography>
        <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
          {accountNumber}
        </Typography>
      </Box>
      <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '40px', fontWeight: 700, letterSpacing: '-1.5px', color: 'var(--text-primary)', lineHeight: 1.1 }}>
        {currency === 'USD' ? '🇺🇸' : '🇨🇴'} {amount}
      </Typography>
      <Typography variant="body2" sx={{ color: 'var(--text-secondary)', mt: 0.5, mb: 2.5 }}>
        {subAmount}
      </Typography>
      <Box sx={{ display: 'flex', gap: 1 }}>
        <AgilActionButton icon={<SwapHorizIcon sx={{ fontSize: 18 }} />} label="Cambiar" onClick={onCambiar} />
        <AgilActionButton icon={<ArrowDownwardIcon sx={{ fontSize: 18 }} />} label="Retirar" onClick={onRetirar} />
        <AgilActionButton icon={<AddIcon sx={{ fontSize: 18 }} />} label="Recargar" onClick={onRecargar} />
      </Box>
    </AgilCard>
  );
}

/**
 * AgilDetailRow — key/value row for transaction details
 */
export function AgilDetailRow({ label, value, valueColor }) {
  return (
    <Box sx={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      py: 1.25, borderBottom: '1px solid var(--border-subtle)',
      '&:last-child': { borderBottom: 'none' },
    }}>
      <Typography sx={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{label}</Typography>
      <Typography sx={{ fontSize: '13px', fontWeight: 500, fontFamily: 'var(--font-mono)', color: valueColor || 'var(--text-primary)' }}>
        {value}
      </Typography>
    </Box>
  );
}
