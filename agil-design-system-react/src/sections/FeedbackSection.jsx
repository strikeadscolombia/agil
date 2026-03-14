import { Box } from '@mui/material';
import { AgilAlert, AgilStepIndicator, AgilSuccessState } from '../components/AgilUI';

export default function FeedbackSection({ SectionWrapper, PreviewBlock }) {
  return (
    <SectionWrapper id="feedback" title="Feedback" description="Alerts, step indicators, and the transaction success state.">
      <PreviewBlock label="AgilAlert — all variants">
        <Box sx={{ display:'flex', flexDirection:'column', gap:2 }}>
          <AgilAlert variant="success" title="Transacción completada" description="Tu cambio de moneda ha sido satisfactorio." />
          <AgilAlert variant="danger" title="Error en la transacción" description="No se pudo procesar el pago. Intenta de nuevo." />
          <AgilAlert variant="warning" title="KYC pendiente" description="Completa tu verificación para operar sin límites." />
          <AgilAlert variant="info" title="En revisión" description="Tu proceso de KYC está bajo revisión. Te notificamos pronto." />
        </Box>
      </PreviewBlock>

      <PreviewBlock label="AgilStepIndicator — KYC / onboarding flow">
        <Box sx={{ display:'flex', flexDirection:'column', gap:4 }}>
          <Box>
            <AgilStepIndicator
              steps={['Datos', 'Documento', 'Selfie', 'Revisión']}
              current={2}
            />
          </Box>
          <Box>
            <AgilStepIndicator
              steps={['Monto', 'Confirmar', 'Listo']}
              current={1}
            />
          </Box>
        </Box>
      </PreviewBlock>

      <PreviewBlock label="AgilSuccessState — completed transaction">
        <Box sx={{ maxWidth: 320 }}>
          <AgilSuccessState
            title="Transacción Completada"
            subtitle="Tu cambio de moneda ha sido satisfactorio"
          />
        </Box>
      </PreviewBlock>
    </SectionWrapper>
  );
}
