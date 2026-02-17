import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button, Box, Typography, Container } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LoginIcon from '@mui/icons-material/Login';

export default function UnauthorizedPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleButtonClick = () => {
    if (isAuthenticated) {
      navigate('/panel');
    } else {
      navigate('/login');
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 8, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)', padding: '4rem 3rem', border: '1px solid #f0f0f0' }}>
        {/* Icono principal */}
        <Box sx={{ width: 120, height: 120, borderRadius: '50%', backgroundColor: '#ffebee', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 3, border: '3px solid #ffcdd2' }}>
          <LockOutlinedIcon sx={{ fontSize: 60, color: '#d32f2f' }} />
        </Box>

        {/* Título principal */}
        <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', color: '#d32f2f', marginBottom: 2, fontSize: { xs: '2rem', md: '2.5rem' } }}>
          No tienes permisos para acceder
        </Typography>

        {/* Texto explicativo */}
        <Typography variant="h6" sx={{ color: '#666', marginBottom: 4, maxWidth: '600px', lineHeight: 1.6, fontSize: { xs: '1rem', md: '1.25rem' } }}>
          Lo sentimos, no tienes los permisos necesarios para acceder a esta página o recurso. 
          {!isAuthenticated 
            ? ' Es posible que necesites iniciar sesión para continuar.'
            : ' Contacta con el administrador si crees que esto es un error.'
          }
        </Typography>

        {/* Botón de acción */}
        <Button variant="contained" size="large" onClick={handleButtonClick} startIcon={isAuthenticated ? <DashboardIcon /> : <LoginIcon />} sx={{ backgroundColor: isAuthenticated ? '#1976d2' : '#2e7d32', '&:hover': { backgroundColor: isAuthenticated ? '#1565c0' : '#1b5e20' }, padding: '12px 32px', fontSize: '1.1rem', fontWeight: '600', borderRadius: '12px', textTransform: 'none', boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)', transition: 'all 0.3s ease' }}>
          {isAuthenticated ? 'Volver al panel' : 'Ir a iniciar sesión'}
        </Button>

        {/* Información adicional */}
        <Box sx={{ marginTop: 4, padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <Typography variant="body2" sx={{ color: '#666', fontSize: '0.875rem' }}>
            💡 <strong>¿Necesitas ayuda?</strong> Si crees que deberías tener acceso a esta página, 
            contacta con el soporte técnico o verifica que tu sesión no haya expirado.
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}