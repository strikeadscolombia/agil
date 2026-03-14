import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import MenuIcon from '@mui/icons-material/Menu';
import { AgilBottomNav } from '../components/AgilUI';

function AppHeaderDemo({ title, showBack = true, showMenu = true }) {
  return (
    <Box sx={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 20px', background:'var(--surface-raised)', borderBottom:'1px solid var(--border-subtle)', borderRadius:'var(--radius-md)' }}>
      {showBack
        ? <ArrowBackIcon sx={{ fontSize:22, color:'var(--text-secondary)', cursor:'pointer' }} />
        : <Box sx={{ width:22 }} />
      }
      <Box sx={{ display:'flex', alignItems:'center', gap:1 }}>
        <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
          <path d="M14 2L25 22H3L14 2Z" fill="#C878E8" opacity="0.9"/>
          <path d="M14 8L21 22H7L14 8Z" fill="#1A1530"/>
        </svg>
        <Typography sx={{ fontSize:'16px', fontWeight:600, letterSpacing:'-0.3px' }}>
          {title || 'ágil'}
        </Typography>
      </Box>
      {showMenu
        ? <MenuIcon sx={{ fontSize:22, color:'var(--text-secondary)', cursor:'pointer' }} />
        : <Box sx={{ width:22 }} />
      }
    </Box>
  );
}

export default function NavigationSection({ SectionWrapper, PreviewBlock }) {
  const [navValue, setNavValue] = useState('home');

  return (
    <SectionWrapper id="navigation" title="Navigation" description="App header bar and bottom tab navigation. The center FAB is always the primary send action.">
      <PreviewBlock label="App header — variants">
        <Box sx={{ display:'flex', flexDirection:'column', gap:2, maxWidth:360 }}>
          <Box>
            <Typography sx={{ fontSize:'11px', color:'var(--text-muted)', fontFamily:'var(--font-mono)', mb:1 }}>Home (no back, with menu)</Typography>
            <AppHeaderDemo showBack={false} showMenu={true} />
          </Box>
          <Box>
            <Typography sx={{ fontSize:'11px', color:'var(--text-muted)', fontFamily:'var(--font-mono)', mb:1 }}>Inner screen (with back, no menu)</Typography>
            <AppHeaderDemo title="Cambiar Moneda" showBack={true} showMenu={false} />
          </Box>
          <Box>
            <Typography sx={{ fontSize:'11px', color:'var(--text-muted)', fontFamily:'var(--font-mono)', mb:1 }}>With title + both actions</Typography>
            <AppHeaderDemo title="Comprar Dólares" />
          </Box>
        </Box>
      </PreviewBlock>

      <PreviewBlock label="AgilBottomNav — interactive">
        <Box sx={{ maxWidth: 375 }}>
          <AgilBottomNav value={navValue} onChange={setNavValue} />
          <Typography sx={{ fontSize:'12px', color:'var(--text-muted)', mt:1.5, fontFamily:'var(--font-mono)' }}>
            Active tab: {navValue}
          </Typography>
        </Box>
      </PreviewBlock>
    </SectionWrapper>
  );
}
