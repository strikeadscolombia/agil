import { Box, Typography, BottomNavigation, BottomNavigationAction } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import SendIcon from '@mui/icons-material/Send';
import GroupIcon from '@mui/icons-material/Group';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

/**
 * AgilBottomNav
 */
export function AgilBottomNav({ value = 'home', onChange }) {
  return (
    <Box sx={{ position: 'relative' }}>
      <BottomNavigation
        value={value}
        onChange={(e, v) => onChange?.(v)}
        sx={{
          background: 'var(--surface-raised)',
          borderTop: '1px solid var(--border-subtle)',
          height: '64px',
          '& .MuiBottomNavigationAction-root': { color: 'var(--text-muted)', minWidth: 0 },
          '& .MuiBottomNavigationAction-root.Mui-selected': { color: 'var(--accent)' },
          '& .MuiBottomNavigationAction-label': { fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500 },
          '& .MuiBottomNavigationAction-label.Mui-selected': { fontSize: '10px' },
        }}
      >
        <BottomNavigationAction label="Inicio" value="home" icon={<HomeIcon sx={{ fontSize: 22 }} />} />
        <BottomNavigationAction label="Card" value="card" icon={<CreditCardIcon sx={{ fontSize: 22 }} />} />
        <BottomNavigationAction
          value="send"
          label="Enviar"
          icon={
            <Box sx={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'linear-gradient(135deg, #C878E8, #EAB0F5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginTop: '-20px', boxShadow: '0 4px 16px rgba(200,120,232,0.45)',
              transition: 'transform 0.15s',
              '&:hover': { transform: 'scale(1.08)' },
            }}>
              <ArrowUpwardIcon sx={{ fontSize: 20, color: '#1A1530' }} />
            </Box>
          }
        />
        <BottomNavigationAction label="Amigos" value="amigos" icon={<GroupIcon sx={{ fontSize: 22 }} />} />
        <BottomNavigationAction label="Ágil" value="agil" icon={<MenuIcon sx={{ fontSize: 22 }} />} />
      </BottomNavigation>
    </Box>
  );
}

/**
 * AgilAvatar
 */
export function AgilAvatar({ initials, size = 'md', color }) {
  const sizes = { sm: 32, md: 44, lg: 60 };
  const fontSizes = { sm: 12, md: 15, lg: 20 };
  const px = sizes[size];

  return (
    <Box sx={{
      width: px, height: px, borderRadius: '50%',
      background: color || 'rgba(200,120,232,0.2)',
      border: '2px solid rgba(200,120,232,0.35)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: fontSizes[size],
      color: 'var(--accent-light)', flexShrink: 0,
    }}>
      {initials}
    </Box>
  );
}

/**
 * AgilTransactionItem
 */
export function AgilTransactionItem({ initials, name, date, amount, type = 'out', avatarColor }) {
  const isPositive = type === 'in';
  return (
    <Box sx={{
      display: 'flex', alignItems: 'center', gap: 1.5,
      padding: '10px 12px', borderRadius: 'var(--radius-md)',
      transition: 'background 0.15s', cursor: 'pointer',
      '&:hover': { background: 'var(--surface-overlay)' },
    }}>
      <AgilAvatar initials={initials} size="md" color={avatarColor} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>{name}</Typography>
        <Typography sx={{ fontSize: '12px', color: 'var(--text-muted)' }}>{date}</Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        {isPositive
          ? <ArrowDownwardIcon sx={{ fontSize: 14, color: 'var(--success)' }} />
          : <ArrowUpwardIcon sx={{ fontSize: 14, color: 'var(--danger)' }} />
        }
        <Typography sx={{
          fontSize: '15px', fontWeight: 600, fontFamily: 'var(--font-mono)',
          color: isPositive ? 'var(--success)' : 'var(--danger)',
        }}>
          {isPositive ? '+' : '-'}{amount}
        </Typography>
      </Box>
    </Box>
  );
}

/**
 * AgilRateStrip — exchange rate display
 */
export function AgilRateStrip({ from = '🇨🇴 COP', to = '🇺🇸 USD', buyRate, sellRate, rate }) {
  return (
    <Box sx={{
      display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap',
      padding: '10px 14px', background: 'var(--surface-overlay)',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)',
      fontSize: '13px',
    }}>
      <Typography sx={{ fontSize: '15px' }}>{from.split(' ')[0]}</Typography>
      <Typography sx={{ fontSize: '12px', color: 'var(--text-muted)' }}>→</Typography>
      <Typography sx={{ fontSize: '15px' }}>{to.split(' ')[0]}</Typography>
      {rate && (
        <Typography sx={{ fontSize: '12px', color: 'var(--text-secondary)', ml: 0.5 }}>
          1 {from.split(' ')[1]} = <span style={{ color: 'var(--success)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{rate}</span> {to.split(' ')[1]}
        </Typography>
      )}
      <Box sx={{ flex: 1 }} />
      {buyRate && (
        <>
          <Typography sx={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Compra</Typography>
          <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 500, color: 'var(--success)' }}>{buyRate}</Typography>
          <Typography sx={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Venta</Typography>
          <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 500, color: 'var(--danger)' }}>{sellRate}</Typography>
        </>
      )}
    </Box>
  );
}

/**
 * AgilPillToggle
 */
export function AgilPillToggle({ options, value, onChange }) {
  return (
    <Box sx={{
      display: 'inline-flex', background: 'var(--surface-overlay)',
      borderRadius: 'var(--radius-full)', padding: '3px',
      border: '1px solid var(--border-subtle)',
    }}>
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange?.(opt.value)}
          style={{
            padding: '6px 16px', borderRadius: 'var(--radius-full)',
            fontSize: '13px', fontWeight: 500, fontFamily: 'var(--font-sans)',
            cursor: 'pointer', border: 'none', transition: 'all 0.2s',
            background: value === opt.value ? 'var(--accent)' : 'transparent',
            color: value === opt.value ? 'white' : 'var(--text-muted)',
            boxShadow: value === opt.value ? '0 2px 8px rgba(200,120,232,0.4)' : 'none',
          }}
        >
          {opt.label}
        </button>
      ))}
    </Box>
  );
}

/**
 * AgilStepIndicator
 */
export function AgilStepIndicator({ steps, current }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
      {steps.map((step, i) => {
        const isDone = i < current;
        const isActive = i === current;
        return (
          <Box key={i} sx={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 'none' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <Box sx={{
                width: 32, height: 32, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '13px', fontWeight: 600, zIndex: 1,
                background: isDone ? 'rgba(52,201,123,0.12)' : isActive ? 'rgba(200,120,232,0.2)' : 'var(--surface-overlay)',
                border: isDone ? '2px solid #34C97B' : isActive ? '2px solid var(--accent)' : '2px solid var(--border-default)',
                color: isDone ? '#34C97B' : isActive ? 'var(--accent-light)' : 'var(--text-muted)',
                boxShadow: isActive ? '0 0 12px rgba(200,120,232,0.25)' : 'none',
              }}>
                {isDone ? '✓' : i + 1}
              </Box>
              <Typography sx={{
                fontSize: '11px',
                color: isDone ? 'var(--success)' : isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                textAlign: 'center', whiteSpace: 'nowrap',
              }}>
                {step}
              </Typography>
            </Box>
            {i < steps.length - 1 && (
              <Box sx={{
                flex: 1, height: '2px', mx: 1, mb: '18px',
                background: isDone ? 'var(--success)' : 'var(--border-subtle)',
              }} />
            )}
          </Box>
        );
      })}
    </Box>
  );
}

/**
 * AgilSuccessState
 */
export function AgilSuccessState({ title, subtitle }) {
  return (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <Box sx={{
        width: 72, height: 72, borderRadius: '50%',
        background: 'rgba(52,201,123,0.12)', border: '2px solid #34C97B',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '32px', margin: '0 auto 16px',
        boxShadow: '0 0 32px rgba(52,201,123,0.25)',
      }}>
        ✓
      </Box>
      <Typography sx={{ fontSize: '20px', fontWeight: 600, mb: 1 }}>{title}</Typography>
      {subtitle && <Typography sx={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{subtitle}</Typography>}
    </Box>
  );
}

/**
 * AgilAlert
 */
const alertConfig = {
  success: { bg: 'rgba(52,201,123,0.12)', color: '#34C97B', border: 'rgba(52,201,123,0.25)', icon: '✓' },
  danger:  { bg: 'rgba(240,86,86,0.12)',  color: '#F05656', border: 'rgba(240,86,86,0.25)',  icon: '✕' },
  warning: { bg: 'rgba(240,160,48,0.12)', color: '#F0A030', border: 'rgba(240,160,48,0.25)',icon: '!' },
  info:    { bg: 'rgba(74,171,224,0.12)', color: '#4AABE0', border: 'rgba(74,171,224,0.25)',icon: 'i' },
};

export function AgilAlert({ variant = 'info', title, description }) {
  const cfg = alertConfig[variant];
  return (
    <Box sx={{
      display: 'flex', gap: 1.5, alignItems: 'flex-start',
      padding: '14px 16px', borderRadius: 'var(--radius-md)',
      background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color,
    }}>
      <Typography sx={{ fontSize: '18px', lineHeight: 1.4, flexShrink: 0 }}>{cfg.icon}</Typography>
      <Box>
        {title && <Typography sx={{ fontWeight: 500, fontSize: '14px', mb: 0.25, color: cfg.color }}>{title}</Typography>}
        {description && <Typography sx={{ fontSize: '13px', opacity: 0.85, color: cfg.color }}>{description}</Typography>}
      </Box>
    </Box>
  );
}
