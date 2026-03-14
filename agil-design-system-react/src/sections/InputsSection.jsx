import { useState } from 'react';
import { Box } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import { AgilInput, AgilSelect, AgilAmountInput } from '../components/AgilInput';
import { InputAdornment } from '@mui/material';

export default function InputsSection({ SectionWrapper, PreviewBlock }) {
  const [amount, setAmount] = useState('400.000');
  const [country, setCountry] = useState('co');

  return (
    <SectionWrapper id="inputs" title="Inputs" description="All form controls. Use AgilAmountInput for currency entry screens. Never use native browser inputs directly — always use these wrapped components.">
      <PreviewBlock label="Text input — states">
        <Box sx={{ display:'grid', gridTemplateColumns:{ xs:'1fr', sm:'1fr 1fr' }, gap:3 }}>
          <AgilInput label="Email" placeholder="myemail@email.com" type="email"
            startAdornment={<InputAdornment position="start"><EmailIcon sx={{ color:'var(--text-muted)', fontSize:18 }} /></InputAdornment>}
          />
          <AgilInput label="Email — filled" value="user@agil.com" type="email"
            startAdornment={<InputAdornment position="start"><EmailIcon sx={{ color:'var(--text-muted)', fontSize:18 }} /></InputAdornment>}
          />
          <AgilInput label="Contraseña — error" type="password" value="wrongpass" error helperText="Contraseña incorrecta"
            startAdornment={<InputAdornment position="start"><LockIcon sx={{ color:'var(--danger)', fontSize:18 }} /></InputAdornment>}
          />
          <AgilInput label="Nombre completo" placeholder="Susantha Silva"
            startAdornment={<InputAdornment position="start"><PersonIcon sx={{ color:'var(--text-muted)', fontSize:18 }} /></InputAdornment>}
          />
        </Box>
      </PreviewBlock>

      <PreviewBlock label="Select — dropdown">
        <Box sx={{ maxWidth: 320 }}>
          <AgilSelect
            label="País de Residencia"
            value={country}
            onChange={e => setCountry(e.target.value)}
            options={[
              { value:'co', label:'🇨🇴 Colombia' },
              { value:'us', label:'🇺🇸 Estados Unidos' },
              { value:'es', label:'🇪🇸 España' },
              { value:'mx', label:'🇲🇽 México' },
            ]}
          />
        </Box>
      </PreviewBlock>

      <PreviewBlock label="Amount input — currency entry (AgilAmountInput)">
        <Box sx={{ maxWidth: 320 }}>
          <AgilAmountInput
            label="Pagas en COP"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            currency="COP"
            subLabel="Saldo disponible: 2.000.000 COP"
          />
          <Box sx={{ height:24 }} />
          <AgilAmountInput
            label="Recibes en USD"
            value="100.00"
            currency="USD"
          />
        </Box>
      </PreviewBlock>
    </SectionWrapper>
  );
}
