import { IconButton, Badge, Button, Typography } from "@mui/material";
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Logout } from "@mui/icons-material";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Marca from "./Marca";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import ToggleTheme from "./ToggleTheme";
import LanguageToggle from "./LanguageToggle";
import { useTheme } from '@mui/material/styles';


export default function NavBar() {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const theme = useTheme();
    

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleLoginClick = () => {
        navigate('/login');
    };

    return (
        <nav style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 1rem', borderBottom: `1px solid ${theme.palette.divider}`, width: '100%', boxSizing: 'border-box', maxWidth: '100%', background: theme.palette.background.paper, color: theme.palette.text.primary}}>
            {/* Izquierda: logo + nombre */}
            <Marca />

            {/* Centro: secciones (MUI Buttons con hover inline) */}
            <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                <Button component={Link} to="/" color="inherit" sx={{textTransform: 'none', padding: '0.25rem 0.5rem', '&:hover': {backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)', color: theme.palette.primary.main}}}>Home</Button>
                
                {isAuthenticated && (
                    <>
                    <Button component={Link} to="/panel" color="inherit" sx={{textTransform: 'none', padding: '0.25rem 0.5rem', '&:hover': {backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)', color: theme.palette.primary.main}}}>Panel</Button>
                    <Button component={Link} to="/mis-campanas" color="inherit" sx={{textTransform: 'none', padding: '0.25rem 0.5rem', '&:hover': {backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)', color: theme.palette.primary.main}}}>Campañas</Button>
                    </>
                )}
            </div>

            {/* Derecha: espacio para más cosas (agrupados) */}
            <div style={{display: 'flex', alignItems: 'center'}}>
                <LanguageToggle />
                <ToggleTheme />
                {isAuthenticated ? (
                    <div style={{display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.15rem', borderRadius: 8}}>
                        <IconButton aria-label="notifications" color="inherit" size="large" sx={{'&:hover': {color: theme.palette.primary.main}}}>
                            <Badge variant="dot" color="error">
                                <NotificationsIcon />
                            </Badge>
                        </IconButton>
                        <div style={{display: 'flex', alignItems: 'center', gap: '0.12rem'}}>
                            <IconButton aria-label="account" size="large" style={{padding: 2, }} sx={{'&:hover': {color: theme.palette.primary.main},color: 'primary.main'}}>
                                <AccountCircleIcon style={{fontSize: 28}} />
                            </IconButton>
                        </div>
                        <Button variant="text" color="inherit" startIcon={<Logout />} onClick={handleLogout}size="small" style={{padding: '0.25rem 0.5rem', textTransform: 'none'}} sx={{'&:hover': {backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}}}
                        >
                            Cerrar Sesión
                        </Button>
                    </div>
                ) : (
                    <div style={{display: 'flex', alignItems: 'center', padding: '0.5rem 1rem'}}>
                        <Typography variant="body2" style={{color: theme.palette.text.secondary, fontStyle: 'italic'}}>
                            Sesión iniciada como invitado
                        </Typography>
                        <Button 
                            variant="outlined" 
                            color="primary" 
                            onClick={handleLoginClick}
                            size="small" 
                            style={{marginLeft: '1rem', padding: '0.25rem 0.75rem', textTransform: 'none'}}
                        >
                            Iniciar Sesión
                        </Button>
                    </div>
                )}
            </div>
        </nav>
    );
}
