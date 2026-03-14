import { Box, Typography } from '@mui/material';
import { AgilCard, AgilBalanceCard, AgilDetailRow } from '../components/AgilCard';

export default function CardsSection({ SectionWrapper, PreviewBlock }) {
  return (
    <SectionWrapper id="cards" title="Cards" description="Surface containers. AgilCard is the base. AgilBalanceCard is the main dashboard widget. AgilDetailRow is used inside transaction detail screens.">
      <PreviewBlock label="AgilBalanceCard — dashboard balance widget">
        <Box sx={{ maxWidth: 340 }}>
          <AgilBalanceCard
            currency="USD"
            amount="500"
            subAmount="~2.000.000 COP"
            accountNumber="42103088421"
          />
        </Box>
      </PreviewBlock>

      <PreviewBlock label="AgilCard — base surface (glass variant)">
        <Box sx={{ display:'grid', gridTemplateColumns:{ xs:'1fr', sm:'1fr 1fr' }, gap:3 }}>
          <AgilCard>
            <Typography sx={{ fontSize:'15px', fontWeight:500, mb:1 }}>Card base</Typography>
            <Typography sx={{ fontSize:'13px', color:'var(--text-secondary)' }}>
              Standard raised surface. Used for grouped content, forms, and info panels.
            </Typography>
          </AgilCard>
          <AgilCard glass>
            <Typography sx={{ fontSize:'15px', fontWeight:500, mb:1 }}>Glass variant</Typography>
            <Typography sx={{ fontSize:'13px', color:'var(--text-secondary)' }}>
              Frosted glass. Use on top of colorful backgrounds or as modal overlays.
            </Typography>
          </AgilCard>
        </Box>
      </PreviewBlock>

      <PreviewBlock label="AgilDetailRow — transaction detail list">
        <Box sx={{ maxWidth: 340 }}>
          <AgilCard>
            <Typography sx={{ fontSize:'15px', fontWeight:500, mb:2 }}>Detalles de la Transacción</Typography>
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
