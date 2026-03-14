import { useState } from 'react';
import { Box } from '@mui/material';
import { AgilBadge } from '../components/AgilBadge';
import { AgilAvatar } from '../components/AgilUI';
import { AgilPillToggle } from '../components/AgilUI';

export default function BadgesSection({ SectionWrapper, PreviewBlock }) {
  const [qrTab, setQrTab] = useState('cop');
  const [currency, setCurrency] = useState('usd');

  return (
    <SectionWrapper id="badges" title="Badges, Toggles & Avatars" description="Status indicators, binary switches, and user avatars.">
      <PreviewBlock label="AgilBadge — all variants">
        <Box sx={{ display:'flex', flexWrap:'wrap', gap:2 }}>
          <AgilBadge variant="success" label="Verificado" />
          <AgilBadge variant="danger" label="Rechazado" />
          <AgilBadge variant="warning" label="Pendiente" />
          <AgilBadge variant="info" label="En revisión" />
          <AgilBadge variant="accent" label="KYC requerido" />
          <AgilBadge variant="neutral" label="COP" showDot={false} />
          <AgilBadge variant="neutral" label="USD" showDot={false} />
        </Box>
      </PreviewBlock>

      <PreviewBlock label="AgilPillToggle — binary switch (e.g. QR COP / USD)">
        <Box sx={{ display:'flex', flexDirection:'column', gap:3 }}>
          <AgilPillToggle
            value={qrTab}
            onChange={setQrTab}
            options={[{ value:'cop', label:'Mi Cuenta COP' }, { value:'usd', label:'Mi Cuenta USD' }]}
          />
          <AgilPillToggle
            value={currency}
            onChange={setCurrency}
            options={[{ value:'cop', label:'🇨🇴 COP' }, { value:'usd', label:'🇺🇸 USD' }]}
          />
        </Box>
      </PreviewBlock>

      <PreviewBlock label="AgilAvatar — sizes">
        <Box sx={{ display:'flex', gap:3, alignItems:'center' }}>
          <AgilAvatar initials="SK" size="sm" />
          <AgilAvatar initials="CA" size="md" />
          <AgilAvatar initials="AG" size="lg" />
          <AgilAvatar initials="EL" size="md" color="rgba(74,171,224,0.2)" />
          <AgilAvatar initials="NB" size="md" color="rgba(52,201,123,0.2)" />
        </Box>
      </PreviewBlock>
    </SectionWrapper>
  );
}
