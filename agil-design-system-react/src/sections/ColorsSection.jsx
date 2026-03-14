import { Box, Typography } from '@mui/material';

const purpleScale = [
  ['50','#F2F0FB'],['100','#E4E1F5'],['200','#C9C3E8'],['300','#A99FD9'],
  ['400','#8B7FCC'],['500','#6B5CB8'],['600','#4E4190'],['700','#3D3370'],
  ['800','#2D2550'],['900','#221D3A'],['950','#1A1530'],
];
const accentScale = [['accent','#C878E8'],['accent-light','#E4AAFF'],['pink-500','#D46FE8'],['pink-300','#EAB0F5']];
const semanticScale = [['success','#34C97B'],['danger','#F05656'],['warning','#F0A030'],['info','#4AABE0']];
const surfaceScale = [['surface-base','#1A1530'],['surface-raised','#221D3A'],['surface-overlay','#2D2550']];

function Swatch({ name, hex }) {
  return (
    <Box sx={{ display:'flex', flexDirection:'column', gap:'6px' }}>
      <Box sx={{ width:'100%', height:44, background:hex, borderRadius:'var(--radius-md)', border:'1px solid var(--border-subtle)' }} />
      <Typography sx={{ fontSize:'11px', fontFamily:'var(--font-mono)', color:'var(--text-secondary)' }}>{name}</Typography>
      <Typography sx={{ fontSize:'10px', fontFamily:'var(--font-mono)', color:'var(--text-muted)' }}>{hex}</Typography>
    </Box>
  );
}

export default function ColorsSection({ SectionWrapper, PreviewBlock }) {
  return (
    <SectionWrapper id="colors" title="Colors" description="All brand colors as CSS variables. Reference these tokens everywhere — never hardcode hex values in components.">
      <PreviewBlock label="Brand — Purple scale">
        <Box sx={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(80px,1fr))', gap:2 }}>
          {purpleScale.map(([n,h]) => <Swatch key={n} name={`purple-${n}`} hex={h} />)}
        </Box>
      </PreviewBlock>
      <PreviewBlock label="Accent — Pink / CTA">
        <Box sx={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(80px,1fr))', gap:2 }}>
          {accentScale.map(([n,h]) => <Swatch key={n} name={n} hex={h} />)}
        </Box>
      </PreviewBlock>
      <PreviewBlock label="Semantic — success / danger / warning / info">
        <Box sx={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(80px,1fr))', gap:2 }}>
          {semanticScale.map(([n,h]) => <Swatch key={n} name={n} hex={h} />)}
        </Box>
      </PreviewBlock>
      <PreviewBlock label="Surfaces">
        <Box sx={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(80px,1fr))', gap:2 }}>
          {surfaceScale.map(([n,h]) => <Swatch key={n} name={n} hex={h} />)}
        </Box>
      </PreviewBlock>
    </SectionWrapper>
  );
}
