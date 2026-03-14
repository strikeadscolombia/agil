import { Box, Typography } from '@mui/material';
import { AgilRateStrip } from '../components/AgilUI';
import { AgilTransactionItem } from '../components/AgilUI';
import { AgilCard, AgilDetailRow } from '../components/AgilCard';
import { AgilBadge } from '../components/AgilBadge';

export default function PatternsSection({ SectionWrapper, PreviewBlock }) {
  return (
    <SectionWrapper id="patterns" title="Patterns" description="Assembled UI patterns used across multiple screens. Import these directly into app screens.">
      <PreviewBlock label="AgilRateStrip — exchange rate display">
        <Box sx={{ display:'flex', flexDirection:'column', gap:2, maxWidth:480 }}>
          <AgilRateStrip
            from="🇨🇴 COP"
            to="🇺🇸 USD"
            buyRate="$4.000"
            sellRate="$3.900"
          />
          <AgilRateStrip
            from="🇨🇴 COP"
            to="🇺🇸 USD"
            rate="4.184,66"
          />
        </Box>
      </PreviewBlock>

      <PreviewBlock label="Transaction feed — AgilTransactionItem">
        <Box sx={{ maxWidth: 400 }}>
          <AgilCard>
            <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'center', mb:2 }}>
              <Typography sx={{ fontSize:'15px', fontWeight:500 }}>Transacciones</Typography>
              <Typography sx={{ fontSize:'12px', color:'var(--accent-light)', cursor:'pointer' }}>Ver Todos</Typography>
            </Box>
            <Box sx={{ display:'flex', gap:1.5, mb:2 }}>
              <AgilBadge variant="success" label="Entradas  100,000,000" />
              <AgilBadge variant="danger" label="Salidas  7,000,000" />
            </Box>
            <AgilTransactionItem initials="CA" name="Carlos Alcaraz" date="Hoy · 2:20 PM" amount="1.560 USD" type="out" avatarColor="rgba(74,171,224,0.2)" />
            <AgilTransactionItem initials="EL" name="Elena" date="Ayer · 10:45 AM" amount="100 USD" type="in" avatarColor="rgba(200,120,232,0.2)" />
            <AgilTransactionItem initials="AP" name="Apple" date="Mar 10 · 9:00 AM" amount="500 USD" type="out" avatarColor="rgba(52,201,123,0.2)" />
            <AgilTransactionItem initials="LP" name="Up Escrow" date="Mar 8 · 3:15 PM" amount="500 USD" type="in" avatarColor="rgba(240,160,48,0.2)" />
          </AgilCard>
        </Box>
      </PreviewBlock>

      <PreviewBlock label="Transaction detail card">
        <Box sx={{ maxWidth: 340 }}>
          <AgilCard>
            <Box sx={{ textAlign:'center', mb:3 }}>
              <Typography sx={{ fontSize:'13px', color:'var(--text-secondary)', mb:0.5 }}>USD</Typography>
              <Typography sx={{ fontSize:'36px', fontWeight:700, fontFamily:'var(--font-mono)', letterSpacing:'-1px' }}>🇺🇸 500</Typography>
            </Box>
            <AgilDetailRow label="Cambiar" value="2.000.000 COP" />
            <AgilDetailRow label="Precio por Dólar" value="$4.000" />
            <AgilDetailRow label="Desde" value="Mi Cuenta USD" />
            <AgilDetailRow label="Hacia" value="Mi Cuenta COP" />
            <AgilDetailRow label="Hora" value="2:20 PM" />
            <AgilDetailRow label="Recibe" value="2.000.000 COPW" valueColor="var(--success)" />
          </AgilCard>
        </Box>
      </PreviewBlock>
    </SectionWrapper>
  );
}
