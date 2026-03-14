import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import GroupIcon from '@mui/icons-material/Group';
import { AgilActionButton } from '../components/AgilButton';
import { AgilButton } from '../components/AgilButton';
import { AgilTransactionItem, AgilRateStrip, AgilSuccessState, AgilStepIndicator } from '../components/AgilUI';
import { AgilDetailRow } from '../components/AgilCard';

function PhoneFrame({ children }) {
  return (
    <Box sx={{
      width: 280, background:'var(--surface-raised)',
      borderRadius:'36px', border:'2px solid var(--border-default)',
      overflow:'hidden', boxShadow:'0 8px 32px rgba(0,0,0,0.5)',
      flexShrink:0, display:'flex', flexDirection:'column', minHeight:520,
    }}>
      {children}
    </Box>
  );
}

function PhoneHeader({ title, showBack, showMenu }) {
  return (
    <Box sx={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 16px', background:'var(--surface-raised)', borderBottom:'1px solid var(--border-subtle)' }}>
      {showBack ? <ArrowBackIcon sx={{ fontSize:20, color:'var(--text-secondary)' }} /> : <Box sx={{ width:20 }} />}
      <Box sx={{ display:'flex', alignItems:'center', gap:'6px' }}>
        <svg width="18" height="18" viewBox="0 0 28 28" fill="none"><path d="M14 2L25 22H3L14 2Z" fill="#C878E8" opacity="0.9"/><path d="M14 8L21 22H7L14 8Z" fill="#1A1530"/></svg>
        <Typography sx={{ fontSize:'15px', fontWeight:600 }}>{title || 'ágil'}</Typography>
      </Box>
      {showMenu ? <MenuIcon sx={{ fontSize:20, color:'var(--text-secondary)' }} /> : <Box sx={{ width:20 }} />}
    </Box>
  );
}

function PhoneBottomNav({ active = 'home' }) {
  const items = [
    { id:'home', icon:<HomeIcon sx={{ fontSize:20 }} />, label:'Inicio' },
    { id:'card', icon:<CreditCardIcon sx={{ fontSize:20 }} />, label:'Card' },
    { id:'send', icon:null, label:'Enviar', isFab:true },
    { id:'amigos', icon:<GroupIcon sx={{ fontSize:20 }} />, label:'Amigos' },
    { id:'agil', icon:<MenuIcon sx={{ fontSize:20 }} />, label:'Ágil' },
  ];
  return (
    <Box sx={{ display:'flex', justifyContent:'space-around', background:'var(--surface-raised)', borderTop:'1px solid var(--border-subtle)', padding:'8px 8px 12px' }}>
      {items.map(item => (
        <Box key={item.id} sx={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'3px', opacity: active===item.id ? 1 : 0.45, minWidth:44 }}>
          {item.isFab
            ? <Box sx={{ width:38, height:38, borderRadius:'50%', background:'linear-gradient(135deg,#C878E8,#EAB0F5)', display:'flex', alignItems:'center', justifyContent:'center', mt:'-16px', boxShadow:'0 4px 14px rgba(200,120,232,0.45)' }}>
                <ArrowUpwardIcon sx={{ fontSize:18, color:'#1A1530' }} />
              </Box>
            : item.icon
          }
          <Typography sx={{ fontSize:'9px', fontWeight:500, color: active===item.id ? 'var(--accent)' : 'var(--text-muted)', mt: item.isFab ? '2px' : 0 }}>{item.label}</Typography>
        </Box>
      ))}
    </Box>
  );
}

// ── SCREEN 1: Home ─────────────────────────────────────────
function HomeScreen() {
  return (
    <PhoneFrame>
      <PhoneHeader showBack={false} showMenu />
      <Box sx={{ flex:1, padding:'16px', overflowY:'auto' }}>
        <Box sx={{ background:'var(--surface-overlay)', borderRadius:'var(--radius-xl)', padding:'16px', mb:2, position:'relative', overflow:'hidden',
          '&::before':{ content:'""', position:'absolute', top:-30, right:-30, width:90, height:90, background:'rgba(200,120,232,0.2)', borderRadius:'50%', filter:'blur(30px)', pointerEvents:'none' }
        }}>
          <Typography sx={{ fontSize:'12px', color:'var(--text-secondary)', mb:0.5 }}>Balance USD</Typography>
          <Typography sx={{ fontFamily:'var(--font-mono)', fontSize:'30px', fontWeight:700, letterSpacing:'-1px' }}>🇺🇸 500</Typography>
          <Typography sx={{ fontSize:'12px', color:'var(--text-secondary)', mb:2 }}>~2.000.000 COP</Typography>
          <Box sx={{ display:'flex', gap:1 }}>
            <AgilActionButton icon={<SwapHorizIcon sx={{ fontSize:16 }} />} label="Cambiar" />
            <AgilActionButton icon={<ArrowDownwardIcon sx={{ fontSize:16 }} />} label="Retirar" />
            <AgilActionButton icon={<AddIcon sx={{ fontSize:16 }} />} label="Recargar" />
          </Box>
        </Box>
        <Typography sx={{ fontSize:'13px', fontWeight:500, mb:1.5 }}>Transacciones</Typography>
        <AgilTransactionItem initials="CA" name="Carlos Alcaraz" date="Hoy" amount="1.560 USD" type="out" avatarColor="rgba(74,171,224,0.2)" />
        <AgilTransactionItem initials="EL" name="Elena" date="Ayer" amount="100 USD" type="in" avatarColor="rgba(200,120,232,0.2)" />
        <AgilTransactionItem initials="AP" name="Apple" date="Mar 10" amount="500 USD" type="out" avatarColor="rgba(52,201,123,0.15)" />
      </Box>
      <PhoneBottomNav active="home" />
    </PhoneFrame>
  );
}

// ── SCREEN 2: Comprar Dólares (MVP screen) ─────────────────
function BuyDollarsScreen() {
  const [amount, setAmount] = useState('400.000');
  return (
    <PhoneFrame>
      <PhoneHeader title="Comprar Dólares" showBack showMenu={false} />
      <Box sx={{ flex:1, padding:'20px', display:'flex', flexDirection:'column' }}>
        <AgilRateStrip from="🇨🇴 COP" to="🇺🇸 USD" rate="4.000" />
        <Box sx={{ mt:3, mb:2 }}>
          <Typography sx={{ fontSize:'12px', color:'var(--text-secondary)', mb:1 }}>Pagas en COP</Typography>
          <Box sx={{ display:'flex', alignItems:'baseline', gap:1 }}>
            <input value={amount} onChange={e => setAmount(e.target.value)}
              style={{ fontSize:'28px', fontWeight:700, fontFamily:'var(--font-mono)', background:'transparent', border:'none', borderBottom:'2px solid var(--accent)', color:'var(--text-primary)', outline:'none', width:'100%', padding:'6px 0', letterSpacing:'-0.5px' }}
            />
            <Typography sx={{ fontFamily:'var(--font-mono)', fontSize:'14px', color:'var(--text-muted)' }}>COP</Typography>
          </Box>
          <Typography sx={{ fontSize:'11px', color:'var(--text-muted)', mt:0.5 }}>Saldo disponible: 2.000.000 COP</Typography>
        </Box>
        <Box sx={{ height:'1px', background:'var(--border-subtle)', my:2 }} />
        <Box sx={{ mb:3 }}>
          <Typography sx={{ fontSize:'12px', color:'var(--text-secondary)', mb:0.5 }}>Recibes en USD</Typography>
          <Typography sx={{ fontFamily:'var(--font-mono)', fontSize:'28px', fontWeight:700, color:'var(--success)', letterSpacing:'-0.5px' }}>$100.00</Typography>
        </Box>
        <Box sx={{ flex:1 }} />
        <AgilButton fullWidth size="lg">Continuar</AgilButton>
      </Box>
    </PhoneFrame>
  );
}

// ── SCREEN 3: Transaction Success ─────────────────────────
function SuccessScreen() {
  return (
    <PhoneFrame>
      <PhoneHeader title="Confirmación" showBack={false} showMenu={false} />
      <Box sx={{ flex:1, padding:'20px', display:'flex', flexDirection:'column' }}>
        <AgilSuccessState title="Transacción Completada" subtitle="Tu cambio de moneda ha sido satisfactorio" />
        <Box sx={{ background:'var(--surface-overlay)', borderRadius:'var(--radius-lg)', padding:'16px', mb:3 }}>
          <AgilDetailRow label="Cambiaste" value="2.000.000 COP" />
          <AgilDetailRow label="Precio USD" value="$4.000" />
          <AgilDetailRow label="Recibiste" value="500 USD" valueColor="var(--success)" />
          <AgilDetailRow label="Hora" value="2:20 PM" />
        </Box>
        <Box sx={{ flex:1 }} />
        <AgilButton fullWidth size="lg">Volver al inicio</AgilButton>
      </Box>
    </PhoneFrame>
  );
}

// ── SCREEN 4: KYC Step ────────────────────────────────────
function KycScreen() {
  return (
    <PhoneFrame>
      <PhoneHeader title="Verificación" showBack showMenu={false} />
      <Box sx={{ flex:1, padding:'20px', display:'flex', flexDirection:'column' }}>
        <Box sx={{ mb:3 }}>
          <AgilStepIndicator steps={['Datos','Doc','Selfie','Listo']} current={1} />
        </Box>
        <Typography sx={{ fontSize:'18px', fontWeight:600, mb:1 }}>Documento de Identidad</Typography>
        <Typography sx={{ fontSize:'13px', color:'var(--text-secondary)', mb:3 }}>Vamos a verificar tu identidad. Sube una foto de tu cédula de ciudadanía.</Typography>
        <Box sx={{ border:'2px dashed var(--border-accent)', borderRadius:'var(--radius-lg)', height:160, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:1, mb:3, background:'rgba(200,120,232,0.04)' }}>
          <Typography sx={{ fontSize:'28px' }}>📄</Typography>
          <Typography sx={{ fontSize:'13px', color:'var(--text-secondary)' }}>Toca para subir</Typography>
          <Typography sx={{ fontSize:'11px', color:'var(--text-muted)' }}>JPG, PNG o PDF</Typography>
        </Box>
        <Box sx={{ flex:1 }} />
        <AgilButton fullWidth size="lg" variant="secondary">Continuar</AgilButton>
      </Box>
    </PhoneFrame>
  );
}

export default function ScreensSection({ SectionWrapper, PreviewBlock }) {
  return (
    <SectionWrapper id="screens" title="Screen Samples" description="Key app screens assembled from design system components. These are real React components — copy them directly into the app.">
      <PreviewBlock label="Home · Comprar Dólares · Success · KYC">
        <Box sx={{ display:'flex', gap:3, flexWrap:'wrap' }}>
          <Box>
            <Typography sx={{ fontSize:'11px', color:'var(--text-muted)', fontFamily:'var(--font-mono)', mb:1.5 }}>Home screen</Typography>
            <HomeScreen />
          </Box>
          <Box>
            <Typography sx={{ fontSize:'11px', color:'var(--text-muted)', fontFamily:'var(--font-mono)', mb:1.5 }}>Comprar Dólares (MVP)</Typography>
            <BuyDollarsScreen />
          </Box>
          <Box>
            <Typography sx={{ fontSize:'11px', color:'var(--text-muted)', fontFamily:'var(--font-mono)', mb:1.5 }}>Transaction success</Typography>
            <SuccessScreen />
          </Box>
          <Box>
            <Typography sx={{ fontSize:'11px', color:'var(--text-muted)', fontFamily:'var(--font-mono)', mb:1.5 }}>KYC step</Typography>
            <KycScreen />
          </Box>
        </Box>
      </PreviewBlock>
    </SectionWrapper>
  );
}
