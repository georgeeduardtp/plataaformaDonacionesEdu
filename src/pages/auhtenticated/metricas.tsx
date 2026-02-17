import { useEffect, useState } from "react";
import { formatCurrency, getDonacionesPorDia, getPanelData } from "../../service/panelService";
import { authService } from "../../service/authService";
import { Alert } from '@mui/material';
import { useTheme } from '@mui/material/styles';

import type { Metricas } from "../../types/metricas";
import StatsCard from "../../components/StatsCard";

import VolunteerActivismOutlinedIcon from '@mui/icons-material/VolunteerActivismOutlined';
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';
import PercentOutlinedIcon from '@mui/icons-material/PercentOutlined';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import { LineChart } from '@mui/x-charts/LineChart';
import type { donacionesPorDia } from "../../types/donacion";
import Loader from "../../components/Loader";

export default function Metricas() {
    const theme = useTheme();
    const[campanas,setCampanas]=useState<Metricas>({
        totalRecaudado: 0,
        numeroDonaciones: 0,
        donacionMedia: 0,
        numeroCampanasActivas: 0,
    });
    const[donaciones,setDonaciones]=useState<donacionesPorDia[]>([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState<string>("");
    
    // Inicializar directamente con el valor de sessionStorage
    const[successMessage,setSuccessMessage]=useState<string | null>(() => {
        const message = sessionStorage.getItem('loginSuccess');
        if (message) {
            sessionStorage.removeItem('loginSuccess'); // con esto limpio el valor para que no aparezca más
        }
        return message;
    });

    
    useEffect(() => {
        if (successMessage) {
            const timer = setTimeout(() => {
                setSuccessMessage(null);
            }, 5000);
            
            return () => clearTimeout(timer); 
        }
    }, [successMessage]);

    useEffect(()=>{
        
        const token = authService.getToken();
        console.log("Token disponible:", !!token);
        console.log("Token valor:", token?.substring(0, 20) + "..."); // puse unos logs porq habia problemas con el token
        getPanelData()
            .then(data=>{
                console.log("Datos recibidos:", data);
                setCampanas(data);
                setLoading(false);
            })
            .catch(error=>{
                console.error("Error fetching panel data:",error);
                setError(error.message);
                setLoading(false);
            });

        getDonacionesPorDia()
            .then(data=>{
                console.log("Donaciones por día:",data);
                setDonaciones(data);
            })
            .catch(error=>{
                console.error("Error fetching donaciones por día:",error);
                setError(error.message);
            });
    },[]);

    

    if (loading) return <Loader />;
    if (error) return <div>Error: {error}</div>;

    return (
        <div style={{padding:"2rem"}}>
            {/* Alerta de éxito */}
            {successMessage && (
                <Alert 
                    variant="filled"
                    severity="success" 
                    style={{ marginBottom: '2rem' ,position:"absolute", top:"7rem", right:"1rem"}}
                    onClose={() => setSuccessMessage(null)}
                >
                    {successMessage}
                </Alert>
            )}
            
            <h1 style={{color: theme.palette.text.primary}}>Metricas totales</h1>
            <div style={{display:"flex", flexDirection:"row", justifyContent:"space-between", marginTop:"2rem", gap:"1rem"}}>
                <StatsCard color="linear-gradient(135deg, #0ba360 0%, #3cba92 100%)" icono={<AttachMoneyOutlinedIcon style={{color:"white"}}/>} titulo="Total Recaudado" valor={`${formatCurrency(campanas.totalRecaudado)}`} />
                <StatsCard color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)" icono={<CampaignOutlinedIcon style={{color:"white"}}/>} titulo="Campañas Activas" valor={`${campanas.numeroCampanasActivas}`} />
                <StatsCard color="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" icono={<VolunteerActivismOutlinedIcon style={{color:"white"}}/>} titulo="Número de Donaciones" valor={`${campanas.numeroDonaciones}`} />
                <StatsCard color="linear-gradient(135deg, #fce1bb 0%, #fcb69f 100%)" icono={<PercentOutlinedIcon style={{color:"white"}}/>} titulo="Donación Media" valor={`${campanas.donacionMedia.toFixed(2)}%`} />
            </div>
            <div style={{marginTop:"2rem"}}>
               
                <h2 style={{color: theme.palette.text.primary}}>Donaciones por Día</h2>
                <div style={{display:"flex", flexDirection:"row", gap:"1rem"}}>
                    <div className="custom-scroll" style={{maxHeight:"540px", overflowY:"auto", border: `1px solid ${theme.palette.divider}`, borderRadius:"8px", padding:"1rem", background: theme.palette.background.paper}}>
                        <div style={{display:"flex", flexDirection:"row", alignItems:"center", marginBottom:"1rem", padding:"1rem", borderBottom: `2px solid ${theme.palette.divider}`, fontWeight:"bold"}}>
                            <h3 style={{margin:0, width: "120px", textAlign: "left", color: theme.palette.text.primary}}>Fecha</h3>
                            <h3 style={{margin:0, width: "200px", textAlign: "center", color: theme.palette.text.primary}}>Total Recaudado</h3>
                            <h3 style={{margin:0, width: "120px", textAlign: "center", color: theme.palette.text.primary}}>Donaciones</h3>
                        </div>
                        {donaciones.map((donacion)=>(
                            <div key={donacion.fecha} style={{marginBottom:"1rem", padding:"1rem", border: `1px solid ${theme.palette.divider}`, borderRadius:"8px", display:"flex", flexDirection:"row", alignItems:"center", backgroundColor: theme.palette.background.default}}>
                                <h3 style={{margin:0, width: "120px", textAlign: "left", color: theme.palette.text.primary}}>{new Date(donacion.fecha).toLocaleDateString()}</h3>
                                <p style={{margin:0, width: "200px", textAlign: "center", color: theme.palette.text.secondary}}>{formatCurrency(donacion.totalRecaudado)}</p>
                                <p style={{margin:0, width: "120px", textAlign: "center", color: theme.palette.text.secondary}}>{donacion.numeroDonaciones}</p>
                            </div>
                        ))}
                    </div>
                     <div style={{display:"flex",flex:1,padding:"1rem",border: `1px solid ${theme.palette.divider}`,borderRadius:"8px",background: theme.palette.background.paper}}>
                        <LineChart
                            xAxis={[{ 
                                data: donaciones.map(d => new Date(d.fecha).getDate()),
                                label: 'Día del mes'
                            }]}
                            series={[
                                {
                                    data: donaciones.map(d => d.totalRecaudado),
                                    area: true,
                                    color: theme.palette.primary.main,
                                    label: 'Total Recaudado (€)',
                                    
                                },
                                
                            ]}
                            height={500}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}