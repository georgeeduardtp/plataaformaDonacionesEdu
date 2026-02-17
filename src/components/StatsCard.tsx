import { Box } from "@mui/material";
import { useTheme } from '@mui/material/styles';


type Props = {
    color?: string;
    icono: React.ReactNode;
    titulo: string;
    valor: string;
}

export default function StatsCard({ color,icono, titulo, valor }: Props) {
    const theme = useTheme();
    
    return (
       <Box sx={{background: theme.palette.background.paper, boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)", display:"flex", flexDirection:"row", justifyContent:"flex-start", padding:"1.5rem", borderRadius:"8px", gap:"1rem", width:"100%", minWidth:"300px"}}>
           <Box sx={{padding:"0.75rem", background: color || theme.palette.primary.main, borderRadius:"8px", display:"flex", alignItems:"center", justifyContent:"center", width:"fit-content"}}>
               {icono}
           </Box>
           <Box>
               <p style={{margin:0, color: theme.palette.text.secondary}}>{titulo}</p>
               <p style={{margin:0, fontSize:"1.25rem", color: theme.palette.text.primary}}>{valor}</p>
           </Box>
       </Box>
    );
}