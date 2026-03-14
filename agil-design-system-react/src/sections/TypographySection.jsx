import { Box, Typography } from '@mui/material';

const typeScale = [
  { label: '40px / 700 mono — Balance amount', sx: { fontSize:'40px', fontWeight:700, fontFamily:'var(--font-mono)', letterSpacing:'-1.5px' }, text: '$500.00' },
  { label: '32px / 700 — Screen title', sx: { fontSize:'32px', fontWeight:700, letterSpacing:'-0.8px' }, text: 'Balance USD' },
  { label: '24px / 600 — Section heading', sx: { fontSize:'24px', fontWeight:600, letterSpacing:'-0.5px' }, text: 'Transacciones' },
  { label: '20px / 600 — Card title', sx: { fontSize:'20px', fontWeight:600 }, text: 'Detalles de la Transacción' },
  { label: '18px / 500 — Subheading', sx: { fontSize:'18px', fontWeight:500 }, text: 'Cambiar Moneda' },
  { label: '15px / 400 — Body', sx: { fontSize:'15px', fontWeight:400 }, text: 'Aquí puedes ver y seguir tu actividad en la app de Ágil Wallet.' },
  { label: '13px / 400 — Secondary / label', sx: { fontSize:'13px', color:'var(--text-secondary)' }, text: 'País de Residencia · Colombia' },
  { label: '11px / 500 — Caption / micro', sx: { fontSize:'11px', fontWeight:500, color:'var(--text-muted)', letterSpacing:'0.05em', textTransform:'uppercase' }, text: 'VER TODOS · 2:20 PM' },
];

const monoScale = [
  { label: '40px / 700 — Balance hero', sx: { fontSize:'40px', fontWeight:700, letterSpacing:'-1.5px' }, text: '🇺🇸 500' },
  { label: '24px / 500 — Mid amount', sx: { fontSize:'24px', fontWeight:500 }, text: '$2.000.000 COP' },
  { label: '16px / 400 — Rate', sx: { fontSize:'16px', color:'var(--text-secondary)' }, text: '1 USD = 4.184,66 COP' },
  { label: '13px / 400 — Inline number', sx: { fontSize:'13px', color:'var(--text-muted)' }, text: '01293741214' },
];

export default function TypographySection({ SectionWrapper, PreviewBlock }) {
  return (
    <SectionWrapper id="typography" title="Typography" description="DM Sans for all UI text. DM Mono for numbers, amounts, and account codes. Never use other fonts.">
      <PreviewBlock label="DM Sans — UI text scale">
        {typeScale.map((t, i) => (
          <Box key={i} sx={{ mb: 3 }}>
            <Typography sx={{ fontSize:'11px', fontFamily:'var(--font-mono)', color:'var(--text-muted)', mb:0.5 }}>{t.label}</Typography>
            <Typography sx={{ fontFamily:'var(--font-sans)', color:'var(--text-primary)', ...t.sx }}>{t.text}</Typography>
          </Box>
        ))}
      </PreviewBlock>
      <PreviewBlock label="DM Mono — amounts & numbers">
        {monoScale.map((t, i) => (
          <Box key={i} sx={{ mb: 3 }}>
            <Typography sx={{ fontSize:'11px', fontFamily:'var(--font-mono)', color:'var(--text-muted)', mb:0.5 }}>{t.label}</Typography>
            <Typography sx={{ fontFamily:'var(--font-mono)', color:'var(--text-primary)', ...t.sx }}>{t.text}</Typography>
          </Box>
        ))}
      </PreviewBlock>
    </SectionWrapper>
  );
}
