import { Box, Typography } from '@mui/material';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AddIcon from '@mui/icons-material/Add';
import SendIcon from '@mui/icons-material/Send';
import CheckIcon from '@mui/icons-material/Check';
import { AgilButton, AgilActionButton } from '../components/AgilButton';

export default function ButtonsSection({ SectionWrapper, PreviewBlock }) {
  return (
    <SectionWrapper id="buttons" title="Buttons" description="Four variants, three sizes. AgilButton wraps MUI Button. Always full-width (fullWidth prop) on mobile screens inside a form flow.">
      <PreviewBlock label="Variants">
        <Box sx={{ display:'flex', flexWrap:'wrap', gap:2, alignItems:'center' }}>
          <AgilButton variant="primary">Continuar</AgilButton>
          <AgilButton variant="secondary">Cancelar</AgilButton>
          <AgilButton variant="ghost">Ver Términos</AgilButton>
          <AgilButton variant="danger">Eliminar cuenta</AgilButton>
          <AgilButton variant="primary" disabled>Deshabilitado</AgilButton>
        </Box>
      </PreviewBlock>

      <PreviewBlock label="Sizes">
        <Box sx={{ display:'flex', flexWrap:'wrap', gap:2, alignItems:'center' }}>
          <AgilButton size="lg">Large · btn-lg</AgilButton>
          <AgilButton size="md">Medium · btn-md</AgilButton>
          <AgilButton size="sm">Small · btn-sm</AgilButton>
        </Box>
      </PreviewBlock>

      <PreviewBlock label="With Material icons">
        <Box sx={{ display:'flex', flexWrap:'wrap', gap:2, alignItems:'center' }}>
          <AgilButton startIcon={<SendIcon />}>Enviar</AgilButton>
          <AgilButton variant="secondary" startIcon={<SwapHorizIcon />}>Cambiar</AgilButton>
          <AgilButton variant="ghost" endIcon={<CheckIcon />}>Confirmar</AgilButton>
          <AgilButton loading>Procesando...</AgilButton>
        </Box>
      </PreviewBlock>

      <PreviewBlock label="Full width — form CTA">
        <Box sx={{ maxWidth: 320 }}>
          <AgilButton fullWidth size="lg">Confirmar y Enviar</AgilButton>
        </Box>
      </PreviewBlock>

      <PreviewBlock label="Action buttons — dashboard trio (Cambiar / Retirar / Recargar)">
        <Box sx={{ display:'flex', gap:2, flexWrap:'wrap' }}>
          <AgilActionButton icon={<SwapHorizIcon sx={{ fontSize:18 }} />} label="Cambiar" />
          <AgilActionButton icon={<ArrowDownwardIcon sx={{ fontSize:18 }} />} label="Retirar" />
          <AgilActionButton icon={<AddIcon sx={{ fontSize:18 }} />} label="Recargar" />
        </Box>
      </PreviewBlock>
    </SectionWrapper>
  );
}
