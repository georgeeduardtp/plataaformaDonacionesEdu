import { Divider } from "@mui/material";
import Marca from "./Marca";
import { useTheme } from '@mui/material/styles';


export default function Footer() {
    const theme = useTheme();
    
    return (
        <footer style={{width: '100%', padding: '1rem', textAlign: 'center', borderTop: `1px solid ${theme.palette.divider}`, marginTop: '2rem', paddingBottom: '2rem', boxSizing: 'border-box', background: theme.palette.background.paper, color: theme.palette.text.primary}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', flexDirection: 'row', justifyContent: 'space-between', marginBottom: '1rem', paddingLeft: '2rem', paddingRight: '2rem'}}>
                <span style={{marginRight: '0.5rem'}}>
                    <Marca />
                    <h5 style={{color: theme.palette.text.primary}}>
                        Tu plataforma de donaciones confiable
                    </h5>
                </span>
                <span style={{marginLeft: '2rem', marginRight: '2rem', textAlign: 'left'}}>
                    <h4 style={{color: theme.palette.text.primary}}>Producto</h4>
                    <p style={{color: theme.palette.text.secondary}}>Características</p>
                    <p style={{color: theme.palette.text.secondary}}>Precios</p>
                    <p style={{color: theme.palette.text.secondary}}>API</p>
                </span>
                <span style={{marginLeft: '2rem', marginRight: '2rem', textAlign: 'left'}}>
                    <h4 style={{color: theme.palette.text.primary}}>Compañía</h4>
                    <p style={{color: theme.palette.text.secondary}}>Sobre nosotros</p>
                    <p style={{color: theme.palette.text.secondary}}>Blog</p>
                    <p style={{color: theme.palette.text.secondary}}>Contacto</p>
                </span>
                <span style={{marginLeft: '2rem', marginRight: '2rem', textAlign: 'left'}}>
                    <h4 style={{color: theme.palette.text.primary}}>Legal</h4>
                    <p style={{color: theme.palette.text.secondary}}>Privacidad</p>
                    <p style={{color: theme.palette.text.secondary}}>Términos</p>
                    <p style={{color: theme.palette.text.secondary}}>Cookies</p>
                </span>
         
            </div>
            <Divider style={{margin:"2rem"}}/>
            <span style={{color: theme.palette.text.secondary}}>© 2026 MyApp. Todos los derechos reservados a George Eduard.</span>
            
        </footer>
    );
}