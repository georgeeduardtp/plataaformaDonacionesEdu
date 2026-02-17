import { useTheme } from '@mui/material/styles';


export default function Marca() {
    const theme = useTheme();
    
    return (
        <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <div style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                <img src="/logo.png" alt="logo" style={{width: 74, height: 64, borderRadius: 6, display: 'block'}} />
            </div>
            <span style={{fontWeight: 700, color: theme.palette.text.primary}}>EasyDonation</span>
        </div>
    );
}
