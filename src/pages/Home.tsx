import { useEffect, useState } from "react";
import { calculoProgreso, getCampanas } from "../service/campanasService";
import type {  CampanaResume } from "../types/campana";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Divider} from "@mui/material";
import Box from '@mui/material/Box';
import LinearProgressWithLabel from "../components/ProgressBar";
import Loader from "../components/Loader";
import { useTheme } from '@mui/material/styles';

export default function Home() {
    const theme = useTheme();
    
    const [campanas, setCampanas] = useState<CampanaResume[]>([]);
    const [hovered, setHovered] = useState<number | null>(null);
    const [loader, setLoader] = useState<boolean>(true);
    useEffect(() => {
        getCampanas().then((data) => {
            setCampanas(data);
            setLoader(false);
        })
        .catch((error) => {
            console.error("Error fetching campanas:", error);
        }).finally(() => {
            setLoader(false);
        });
    }, []);


    if (loader) {
        return (
            <Loader />
        );
    }

  return (
    <div style={{padding:"1rem"}}>
        <div style={{display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingLeft: "2rem",paddingRight: "2rem", width: '100%', boxSizing: 'border-box'}}>
            <div style={{textAlign: 'left', marginTop: '2rem', flex: 1}}>
                <h3 style={{fontSize: '1.9rem', margin: 0, color: theme.palette.text.primary}}>Bienvenido a la seccion campañas</h3>
                <p style={{fontSize: '1.15rem', marginTop: '0.5rem', color: theme.palette.text.secondary}}>Explora la amplia variedad de campañas disponibles y sus datos en tiempo real</p>
            </div>
            
        </div>

        <Divider style={{margin:"2rem"}}/>
       
        <div style={{padding: '2rem'}}>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem'}}>
                    {campanas.map((campana, i) => (
                        <Card 
                            key={campana.id} 
                            onMouseEnter={() => setHovered(i)}
                            onMouseLeave={() => setHovered(null)}
                            style={{display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: '8px', boxShadow: hovered === i ? '0 4px 16px rgba(0, 0, 0, 0.2)' : '0 2px 8px rgba(0, 0, 0, 0.1)', transition: 'box-shadow 200ms ease-in-out', height: '100%'}}
                        >
                            <div style={{position: 'relative', width: '100%', height: 140, overflow: 'hidden'}}>
                                <img 
                                    src={`https://picsum.photos/seed/${campana.id}/400/200`}
                                    alt={campana.nombre}
                                    style={{width: '100%', height: 'auto', borderRadius: '4px'}}
                                />
                                <div style={{position: 'absolute', top:8, right:8}}>
                                    <Chip 
                                        label={campana.estado} 
                                        sx={{padding: "4px 8px",color: "white",fontSize: '0.75rem',fontWeight: '600',borderRadius: '16px',boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",border: "2px solid rgba(255, 255, 255, 0.3)", backdropFilter: "blur(4px)",backgroundColor: campana.estado === 'ACTIVA' ? 'status.active' : 'status.inactive','&:hover': { transform: 'scale(1.05)',transition: 'transform 0.2s ease'
                                            }
                                        }} 
                                    />
                                </div>
                            </div>
                            <div style={{padding:"1rem",paddingTop:"0.25rem", display: 'flex', flexDirection: 'column', flexGrow: 1}}>
                                <div style={{display:"flex", alignItems:"flex-start"}}>
                                    <h2 style={{fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem',marginTop:"0.75rem",margin: 0, color: theme.palette.text.primary}}>{campana.nombre}</h2>
                                </div>
                                <div style={{display:"flex",flexDirection:"row",justifyContent:"space-between",marginTop:"0.75rem",alignItems:"center"}}>
                                    <Box sx={{fontSize: '0.9rem'}}>
                                        <span style={{fontSize: '0.875rem', color: theme.palette.text.primary, margin: 0,fontWeight: 'bold'}}>Recaudado:</span> <span style={{color: theme.palette.primary.main, fontWeight:"bold"}}>${campana.recaudado.toLocaleString()}</span>
                                        <span style={{margin: '0 0.5rem', color: theme.palette.text.secondary}}>/</span>
                                        <span style={{fontSize: '0.875rem', color: theme.palette.text.primary, margin: 0,fontWeight: 'bold'}}>${campana.objetivoRecaudacion.toLocaleString()}</span>
                                    </Box>
                                    
                                </div>
                                {(() => {
                                    const calculo = calculoProgreso(campana.recaudado, campana.objetivoRecaudacion);
                                    return <LinearProgressWithLabel value={calculo} displayValue={calculo} />;
                                })()}
                                <Button href={`/campaign/${campana.id}`} variant="contained" sx={{backgroundColor: 'primary', marginTop: '1rem', '&:hover': {backgroundColor: 'primary.dark',color:"white"}}}>
                                    <InfoOutlinedIcon style={{ marginRight: '0.5rem' }} />
                                        Ver Detalles
                                </Button>
                                
                            
                            </div>
                            
                        </Card>
                    ))}
                </div>
            </div>
    </div>
  );
}