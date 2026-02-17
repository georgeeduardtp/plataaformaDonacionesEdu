import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button, Box, Typography, Container } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import HomeIcon from '@mui/icons-material/Home';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

export default function PageNotFound() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  const handleGoPanel = () => {
    navigate('/panel');
  };

  return (
    <Container maxWidth="md" sx={{ py: 4, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)', padding: '2rem 3rem', border: '1px solid #f0f0f0' }}>
        {/* Número 404 grande */}
        <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '4.5rem' }, fontWeight: 'bold', color: 'primary.main', marginBottom: 1, textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)' }}>
          404
        </Typography>

        {/* Icono principal */}
        <Box sx={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: 'primary.light', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 2, border: '3px solid rgba(25, 118, 210, 0.3)' }}>
          <SearchOffIcon sx={{ fontSize: 50, color: 'white' }} />
        </Box>

        {/* Título principal */}
        <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', color: '#333', marginBottom: 2, fontSize: { xs: '1.75rem', md: '2.25rem' } }}>
          Página no encontrada
        </Typography>

        {/* Texto explicativo */}
        <Typography variant="h6" sx={{ color: '#666', marginBottom: 3, maxWidth: '700px', lineHeight: 1.6, fontSize: { xs: '1rem', md: '1.25rem' } }}>
          Lo sentimos, la página que estás buscando no existe o ha sido movida. 
          Verifica la URL o navega a una de nuestras páginas principales.
        </Typography>

        {/* Botones de acción */}
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button variant="contained" size="large" onClick={handleGoHome} startIcon={<HomeIcon />} sx={{ backgroundColor: 'primary.main', '&:hover': { backgroundColor: 'primary.dark' }, padding: '12px 24px', fontSize: '1rem', fontWeight: '600', borderRadius: '12px', textTransform: 'none', boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)', transition: 'all 0.3s ease' }}>
            Ir al inicio
          </Button>

          {isAuthenticated && (
            <Button variant="outlined" size="large" onClick={handleGoPanel} startIcon={<DashboardIcon />} sx={{ borderColor: 'primary.main', color: 'primary.main', '&:hover': { borderColor: 'primary.dark', backgroundColor: '#f5f5f5' }, padding: '12px 24px', fontSize: '1rem', fontWeight: '600', borderRadius: '12px', textTransform: 'none', transition: 'all 0.3s ease' }}>
              Ir al panel
            </Button>
          )}
        </Box>

        {/* Información adicional */}
        <Box sx={{ marginTop: 4, padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <Typography variant="body2" sx={{ color: '#666', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 1 }}>
            <HelpOutlineIcon sx={{ fontSize: '1rem', color: 'primary.main' }} />
            <span><strong>¿Necesitas ayuda?</strong> Si llegaste aquí desde un enlace interno, 
            puede que tengamos un problema.</span>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}