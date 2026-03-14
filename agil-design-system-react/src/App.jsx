import { useState } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Box, Typography, Divider } from '@mui/material';
import { muiTheme } from './tokens/theme';
import ColorsSection from './sections/ColorsSection';
import TypographySection from './sections/TypographySection';
import ButtonsSection from './sections/ButtonsSection';
import InputsSection from './sections/InputsSection';
import CardsSection from './sections/CardsSection';
import BadgesSection from './sections/BadgesSection';
import NavigationSection from './sections/NavigationSection';
import FeedbackSection from './sections/FeedbackSection';
import PatternsSection from './sections/PatternsSection';
import ScreensSection from './sections/ScreensSection';
import './index.css';

const theme = createTheme(muiTheme);

const navSections = [
  { id: 'colors',     label: 'Colors',           group: 'Foundation' },
  { id: 'typography', label: 'Typography',        group: 'Foundation' },
  { id: 'buttons',    label: 'Buttons',           group: 'Components' },
  { id: 'inputs',     label: 'Inputs',            group: 'Components' },
  { id: 'cards',      label: 'Cards',             group: 'Components' },
  { id: 'badges',     label: 'Badges & Toggles',  group: 'Components' },
  { id: 'navigation', label: 'Navigation',        group: 'Components' },
  { id: 'feedback',   label: 'Feedback',          group: 'Components' },
  { id: 'patterns',   label: 'Patterns',          group: 'Patterns'   },
  { id: 'screens',    label: 'Screen Samples',    group: 'Patterns'   },
];

function groupBy(arr, key) {
  return arr.reduce((acc, item) => { (acc[item[key]] = acc[item[key]] || []).push(item); return acc; }, {});
}

export function SectionWrapper({ id, title, description, children }) {
  return (
    <Box component="section" id={id} sx={{ mb: 10, scrollMarginTop: '32px' }}>
      <Typography variant="h3" sx={{ mb: 0.5, color: 'var(--text-primary)' }}>{title}</Typography>
      {description && <Typography sx={{ fontSize: '14px', color: 'var(--text-secondary)', mb: 4, maxWidth: 560 }}>{description}</Typography>}
      {children}
    </Box>
  );
}

export function PreviewBlock({ label, children, sx = {} }) {
  return (
    <Box sx={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '24px', mb: 2, ...sx }}>
      {label && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <Box sx={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
          <Typography sx={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{label}</Typography>
        </Box>
      )}
      {children}
    </Box>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('colors');
  const groups = groupBy(navSections, 'group');

  const scrollToSection = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex', minHeight: '100vh', background: 'var(--surface-base)' }}>
        {/* SIDEBAR */}
        <Box component="nav" sx={{ position: 'fixed', top: 0, left: 0, width: 220, height: '100vh', background: 'var(--surface-raised)', borderRight: '1px solid var(--border-subtle)', padding: '24px', overflowY: 'auto', zIndex: 100, display: { xs: 'none', md: 'block' } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4, pb: 3, borderBottom: '1px solid var(--border-subtle)' }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 2L25 22H3L14 2Z" fill="#C878E8" opacity="0.9"/><path d="M14 8L21 22H7L14 8Z" fill="#1A1530"/></svg>
            <Typography sx={{ fontSize: '18px', fontWeight: 600, letterSpacing: '-0.3px' }}>ágil</Typography>
            <Box sx={{ ml: 'auto', fontSize: '10px', fontFamily: 'var(--font-mono)', background: 'rgba(200,120,232,0.2)', color: 'var(--accent-light)', border: '1px solid var(--border-accent)', padding: '2px 7px', borderRadius: '999px' }}>v1.0</Box>
          </Box>
          {Object.entries(groups).map(([group, items]) => (
            <Box key={group} sx={{ mb: 3 }}>
              <Typography sx={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', mb: 1, pl: 1 }}>{group}</Typography>
              {items.map(item => (
                <Box key={item.id} onClick={() => scrollToSection(item.id)} sx={{ display: 'block', padding: '7px 12px', borderRadius: 'var(--radius-sm)', color: activeSection === item.id ? 'var(--text-primary)' : 'var(--text-secondary)', background: activeSection === item.id ? 'var(--surface-overlay)' : 'transparent', fontSize: '13px', cursor: 'pointer', transition: 'all 0.15s', '&:hover': { background: 'var(--surface-overlay)', color: 'var(--text-primary)' } }}>
                  {item.label}
                </Box>
              ))}
            </Box>
          ))}
        </Box>

        {/* MAIN */}
        <Box component="main" sx={{ ml: { xs: 0, md: '220px' }, p: { xs: 3, md: '48px 64px' }, maxWidth: 1100, flex: 1 }}>
          <Box sx={{ mb: 8 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <svg width="36" height="36" viewBox="0 0 28 28" fill="none"><path d="M14 2L25 22H3L14 2Z" fill="#C878E8" opacity="0.9"/><path d="M14 8L21 22H7L14 8Z" fill="#1A1530"/></svg>
              <Typography variant="h2" sx={{ letterSpacing: '-0.8px' }}>Ágil Design System</Typography>
              <Box sx={{ ml: 1, fontSize: '12px', fontFamily: 'var(--font-mono)', background: 'rgba(200,120,232,0.2)', color: 'var(--accent-light)', border: '1px solid var(--border-accent)', padding: '3px 10px', borderRadius: '999px' }}>v1.0</Box>
            </Box>
            <Typography sx={{ color: 'var(--text-secondary)', maxWidth: 520, fontSize: '15px' }}>
              The single source of truth for Ágil's visual language. Every component used to build the app lives here as reusable React code.
            </Typography>
          </Box>

          <ColorsSection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Divider sx={{ borderColor: 'var(--border-subtle)', my: 6 }} />
          <TypographySection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Divider sx={{ borderColor: 'var(--border-subtle)', my: 6 }} />
          <ButtonsSection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Divider sx={{ borderColor: 'var(--border-subtle)', my: 6 }} />
          <InputsSection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Divider sx={{ borderColor: 'var(--border-subtle)', my: 6 }} />
          <CardsSection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Divider sx={{ borderColor: 'var(--border-subtle)', my: 6 }} />
          <BadgesSection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Divider sx={{ borderColor: 'var(--border-subtle)', my: 6 }} />
          <NavigationSection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Divider sx={{ borderColor: 'var(--border-subtle)', my: 6 }} />
          <FeedbackSection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Divider sx={{ borderColor: 'var(--border-subtle)', my: 6 }} />
          <PatternsSection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Divider sx={{ borderColor: 'var(--border-subtle)', my: 6 }} />
          <ScreensSection SectionWrapper={SectionWrapper} PreviewBlock={PreviewBlock} />
          <Box sx={{ height: 80 }} />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
