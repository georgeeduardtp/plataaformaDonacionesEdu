import { Alert, Button, Card, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { UserLogin } from '../../types/user';
import { authService } from '../../service/authService';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '@mui/material/styles';
import { useLanguage } from '../../context/LanguageContext';

export default function LoginPage() {
    const theme = useTheme();
    const navigate = useNavigate();
    const { login } = useAuth();
    const { t } = useLanguage();
    
    // Estado para los campos
    const [credentials, setCredentials] = useState<UserLogin>({
        usuario: '',
        contrasena: '' // O el nombre que tenga en tu type UserLogin
    });
    
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const loginResponse = await authService.login(credentials);
            
            login(loginResponse.accessToken);
            
            //establezco en la propia sesion una key y un mensaje para luego recogerlo en metricas.tsx
            sessionStorage.setItem('loginSuccess', t('login.successMessage'));
            
            // Si no da error, redirijo al Dashboard o Home
            navigate('/panel');
            
        } catch (error) {
           
            console.error('Error al iniciar sesión:', error);
            setError(error instanceof Error ? error.message : t('login.errorGeneral'));
        } finally {
            setLoading(false);
           
        }
    };
  return (
        <div style={{minHeight: '100vh', background: theme.palette.mode === 'dark' ? 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' : 'linear-gradient(135deg, #f5f7fa 0%, #c3e2c7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem'}}>
            <Card style={{padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', backgroundColor: theme.palette.background.paper, width: '100%', maxWidth: '400px'}}>
                
                <div style={{textAlign: 'center', marginBottom: '2rem'}}>
                    <Typography sx={{color: 'primary.main', fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem'}} variant="h4">{t('login.title')}</Typography>
                    <Typography variant="body1" style={{color: theme.palette.text.secondary, fontSize: '1rem'}}>{t('login.subtitle')}</Typography>
                </div>

                
                {error && (
                    <Alert severity="error" style={{ marginBottom: '1.5rem' }}>
                        {error}
                    </Alert>
                )}

              
                <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                    
                    <TextField fullWidth label={t('login.emailLabel')} variant="outlined" type="username" placeholder={t('login.emailPlaceholder')} style={{backgroundColor: theme.palette.background.default}} name="usuario" value={credentials.usuario} onChange={handleChange} required />
                    
                    <TextField fullWidth label={t('login.passwordLabel')} variant="outlined" type="password" placeholder={t('login.passwordPlaceholder')} style={{backgroundColor: theme.palette.background.default}} name="contrasena" value={credentials.contrasena} onChange={handleChange} required />
                    
                    <Button fullWidth variant="contained" size="large" type="submit" disabled={loading} sx={{backgroundColor: loading ? theme.palette.action.disabled : theme.palette.primary.main, fontSize: '1.1rem', fontWeight: 'bold', padding: '12px 0', textTransform: 'none', borderRadius: '8px', boxShadow: `0 4px 12px ${theme.palette.primary.main}40`, marginTop: '1rem'}}>{loading ? t('login.loginButtonLoading') : t('login.loginButton')}</Button>

                    <div style={{textAlign: 'center', marginTop: '1rem'}}>
                        <Typography variant="body2" style={{color: theme.palette.text.secondary}}>
                            {t('login.noAccount')}{' '}
                            <Button 
                                variant="text" 
                                onClick={() => navigate('/')} // Navegar a home como invitado
                                sx={{textTransform: 'none', fontWeight: 'bold', color: 'primary.main'}}
                            >
                                {t('login.guestAccess')}
                            </Button>
                        </Typography>
                    </div>
                </form>
            </Card>
        </div>
    );
}
    