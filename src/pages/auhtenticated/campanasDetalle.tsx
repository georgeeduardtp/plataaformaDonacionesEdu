import { useEffect, useState } from "react";
import type {  CampanaDetail, CampanaMetricas } from "../../types/campana";
import { useParams, useNavigate } from "react-router-dom";
import { calculoProgreso } from "../../service/campanasService";

import Loader from "../../components/Loader";
import { donacionesRecientesCampana, getDonacionesPorDiaCampana, getMetricasCampana, getMisCampanasById } from "../../service/misCampanasService";
import LinearProgressWithLabel from "../../components/ProgressBar";
import StatsCard from "../../components/StatsCard";
import { Button, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Divider } from "@mui/material";
import { BarChart } from '@mui/x-charts/BarChart';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import CelebrationIcon from '@mui/icons-material/Celebration';
import EuroIcon from '@mui/icons-material/Euro';
import PeopleIcon from '@mui/icons-material/People';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import type { Donacion } from "../../types/donacion";
import { useTheme } from '@mui/material/styles';

export default function CampanasDetalle() {

  const theme = useTheme();
  const[campanaData,setCampanaData]=useState<CampanaDetail>({
    id:"",
    nombre:"",
    descripcion:"",
    objetivoRecaudacion:0,
    recaudado:0,
    estado:"ACTIVA",
    fechaFinalizacion:null
  });
  const[campanaMetrica,setCampanaMetrica]=useState<CampanaMetricas>({
    totalRecaudado:0,
    numeroDonaciones:0,
    donacionMedia:0
  });
  const[donacionesStats,setDonacionesStats]=useState<{fecha: string,totalRecaudado: number, numeroDonaciones: number}[]>([{
        fecha: "", 
        totalRecaudado: 0, 
        numeroDonaciones: 0
  }]);

  const[donacionesRecientes,setDonacionesRecientes]=useState<Donacion[]>([{
    idDonacion: "",
    fecha: "",
    importe: 0,
    metodoPago: "TARJETA",
    nombreDonante: "",
    emailDonante: "",
    mensaje: "",

  }]);

  const[error, setError] = useState<string | null>(null);
  const[isLoading, setIsLoading] = useState<boolean>(false);
  const {id} = useParams();
  const navigate = useNavigate(); //me gusta mas esto que el popBack
  const calculo = calculoProgreso(campanaData.recaudado, campanaData.objetivoRecaudacion);
  useEffect(() => {
          if (!id) return; 
          const fetchCampana = async () => {
              setIsLoading(true);
              try {
                  const data = await getMisCampanasById(id);
                  setCampanaData(data);
              } catch (err) {
                  console.error(err);
                  setError('Error al cargar la campaña');
              } finally {
                  setIsLoading(false);
              }
          };
          fetchCampana();
  
      }, [id]);

    useEffect(() => {
          if (!id) return; 
          const fetchCampanaMetrica = async () => {
              setIsLoading(true);
              try {
                  const data = await getMetricasCampana(id);
                  setCampanaMetrica(data);
              } catch (err) {
                  console.error(err);
                  setError('Error al cargar las métricas de la campaña');
              } finally {
                  setIsLoading(false);
              }
          };
          fetchCampanaMetrica();
  
      }, [id]);

    useEffect(() => {
          if (!id) return;
            const fetchDonaciones = async () => {
                setIsLoading(true);
                try {
                    const data = await getDonacionesPorDiaCampana(id);
                    setDonacionesStats(data);
                } catch (err) {
                    console.error(err);
                    setError('Error al cargar las donaciones de la campaña');
                } finally {
                    setIsLoading(false);
                }
            };
            fetchDonaciones();
    }, [id]);
    useEffect(() => {
          if (!id) return;
            const fetchDonacionesRecientes = async () => {
                setIsLoading(true);
                try {
                    const data = await donacionesRecientesCampana(id);
                    setDonacionesRecientes(data);
                } catch (err) {
                    console.error(err);
                    setError('Error al cargar las donaciones recientes de la campaña');
                }
                finally {
                    setIsLoading(false);
                }
            };
            fetchDonacionesRecientes();
    }, [id]);

  if (isLoading) {
          return <Loader />;
      }
  if (error) {
          return <div>{error}</div>;
}
  return (
    <div>
            <div className="hero" style={{ position: "relative", width: '100%', height: '250px', overflow: 'hidden' }}>
                <img src={`https://picsum.photos/seed/${campanaData.id}/1920/250`} alt={campanaData.nombre}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{width:"60%", display:"flex",position: "absolute",top: 16,left: 16,zIndex: 10 }}>
                    <Button variant="text" startIcon={<KeyboardDoubleArrowLeftIcon />} onClick={() => navigate(-1)} style={{marginBottom: "0.75rem",color: "white"}}>Volver al inicio</Button>
                 </div>
                
                <div style={{position: 'absolute', top: 0,left: 0,width: '100%',height: '100%',background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.9) 100%)' }} />
                    <div style={{position: "absolute",bottom: 8,left: 0,padding: '2rem',display: 'flex',flexDirection: 'row',gap: '1rem',fontSize: '2.2rem',color: 'white',zIndex: 600 }}>
                        <span style={{ fontWeight: 'bold' }}>Campaña:</span> {campanaData.nombre}
                </div>
                <div style={{position: 'absolute', bottom:8, right:8,padding: '2rem'}}>
                     <Chip label={campanaData.estado} sx={{zIndex: 10, padding: "16px 32px",color: "white",fontSize: '0.95rem',fontWeight: '600',borderRadius: '16px',boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",border: "2px solid rgba(255, 255, 255, 0.3)", backdropFilter: "blur(4px)",backgroundColor: campanaData.estado === 'ACTIVA' ? 'status.active' : 'status.inactive','&:hover': { transform: 'scale(1.05)',transition: 'transform 0.2s ease'} }} />               
                </div>
            </div>
            <div className="content" style={{padding: '2rem', display: 'flex', flexDirection: 'row', gap: '1rem'}}>
                <div className="Descripcion" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"flex-start",alignItems:"flex-start",backgroundColor: theme.palette.background.paper,padding: '1rem',borderRadius: '8px',boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'}}>
                    <span style={{fontSize:"2rem",fontWeight: "bold", color: theme.palette.text.primary}}>Descripción</span>
                    <span style={{marginTop: '1rem', color: theme.palette.text.secondary}}>{campanaData.descripcion}</span>
                </div>
                <div className="Progreso" style={{flex:1,display:"flex",flexDirection:"column",alignItems:"flex-start",backgroundColor: theme.palette.background.paper,padding: '1.5rem',borderRadius: '12px',boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'}}>
                    <span style={{fontSize:"2rem",fontWeight: "bold", marginBottom: '1.5rem', color: theme.palette.text.primary}}>Progreso de Recaudación</span>
                    <div style={{display: 'flex', gap: '1rem', width: '100%', marginBottom: '1.5rem'}}>
                        <div style={{flex: 1, backgroundColor: theme.palette.background.default, padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)', border: `1px solid ${theme.palette.divider}`}}>
                            <div style={{fontSize: '0.875rem', color: theme.palette.text.secondary, fontWeight: '500', marginBottom: '0.25rem'}}>OBJETIVO</div>
                            <div style={{fontSize: '1.25rem', fontWeight: 'bold', color: theme.palette.primary.main}}>${campanaData.objetivoRecaudacion.toLocaleString()}</div>
                        </div>
                        <div style={{flex: 1, backgroundColor: theme.palette.background.default, padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)', border: `1px solid ${theme.palette.divider}`}}>
                            <div style={{fontSize: '0.875rem', color: theme.palette.text.secondary, fontWeight: '500', marginBottom: '0.25rem'}}>RECAUDADO</div>
                            <div style={{fontSize: '1.25rem', fontWeight: 'bold', color: theme.palette.primary.main}}>${campanaData.recaudado.toLocaleString()}</div>
                        </div>
                    </div>

                    
                    <div style={{width: '100%'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem'}}>
                            <span style={{fontSize: '0.875rem', fontWeight: '500', color: theme.palette.text.secondary}}>Progreso</span>
                            <span style={{fontSize: '1rem', fontWeight: 'bold', color: calculo >= 100 ? theme.palette.primary.main : theme.palette.text.primary}}>{Math.round(calculo)}%</span>
                        </div>
                        <LinearProgressWithLabel value={calculo} displayValue={calculo} />
                        {calculo >= 100 && (
                            <div style={{marginTop: '0.5rem', padding: '0.5rem', backgroundColor: theme.palette.mode === 'dark' ? 'rgba(76, 175, 80, 0.15)' : '#e8f5e8', borderRadius: '6px', textAlign: 'center'}}>
                                <span style={{fontSize: '0.875rem', color: theme.palette.primary.main, fontWeight: '500', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                    <CelebrationIcon style={{marginRight: '8px'}} /> ¡Objetivo alcanzado!
                                </span>
                            </div>
                        )}
                    </div>
                    
                </div> 
            </div>
            
            {/* KPIs Seccion */}
            <div style={{padding: '0 2rem 0rem 2rem',display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: '2rem'}}>
                <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start',flex:1}}>
                    <h2 style={{marginBottom: '1.5rem', fontSize: '2rem', fontWeight: 'bold', color: theme.palette.text.primary}}>Métricas de la Campaña</h2>
                    <StatsCard 
                        color="linear-gradient(135deg, #2E7D32, #66BB6A)" 
                        icono={<EuroIcon style={{color: 'white', fontSize: '2rem'}} />} 
                        titulo="Total Recaudado" 
                        valor={`€${campanaMetrica.totalRecaudado.toLocaleString()}`} 
                    />
                    <StatsCard 
                        color="linear-gradient(135deg, #1976D2, #42A5F5)" 
                        icono={<PeopleIcon style={{color: 'white', fontSize: '2rem'}} />} 
                        titulo="Número de Donaciones" 
                        valor={campanaMetrica.numeroDonaciones.toString()} 
                    />
                    <StatsCard 
                        color="linear-gradient(135deg, #F57C00, #FFB74D)" 
                        icono={<TrendingUpIcon style={{color: 'white', fontSize: '2rem'}} />} 
                        titulo="Donación Media" 
                        valor={`€${campanaMetrica.donacionMedia.toFixed(2)}`} 
                    />
                </div>
                <div style={{display:"flex",flexDirection:"column",flex:2.5,padding:"1.5rem",paddingBottom:0}}>
                    <h2 style={{margin:0, fontSize: '2rem', fontWeight: 'bold', color: theme.palette.text.primary}}>Donaciones por Día</h2>
                    <div style={{display:"flex",flex:1,marginTop:"1rem",border: `1px solid ${theme.palette.divider}`,borderRadius:"8px",background: theme.palette.background.paper}}>
                        <BarChart
                        dataset={donacionesStats.map(d => ({
                            dia: new Date(d.fecha).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' }),
                            donaciones: d.numeroDonaciones,
                            recaudado: d.totalRecaudado
                        }))}
                        xAxis={[{
                            scaleType: 'band',
                            dataKey: 'dia',
                            label: 'Fecha'
                        }]}
                        series={[
                            {
                                dataKey: 'donaciones',
                                label: 'Número de Donaciones',
                                color: theme.palette.primary.main
                            },
                            {
                                dataKey: 'recaudado',
                                label: 'Total Recaudado (€)',
                                color: theme.palette.primary.dark
                            }
                        ]}
                        width={700}
                        height={400}
                        margin={{ left: 20, right: 20, top: 20, bottom: 30 }}
                    />
                 </div>
                </div>
            </div>
            <Divider style={{margin:"2.5rem"}}/>
            {/* Tabla de Donaciones Recientes */}
            <div style={{padding: '0 2rem 2rem 2rem'}}>
                <h2 style={{marginBottom: '1.5rem', fontSize: '2rem', fontWeight: 'bold',marginTop:0, color: theme.palette.text.primary}}>Donaciones Recientes</h2>
                <TableContainer 
                    component={Paper} 
                    className="custom-scroll"
                    style={{
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', 
                        borderRadius: '12px',
                        maxHeight: '400px',
                        overflowY: 'auto'
                    }}
                >
                    <Table sx={{ minWidth: 650 }} aria-label="tabla de donaciones recientes">
                        <TableHead>
                            <TableRow style={{backgroundColor: theme.palette.mode === 'dark' ? theme.palette.background.default : '#f5f5f5'}}>
                                <TableCell style={{fontWeight: 'bold', fontSize: '1rem', color: theme.palette.text.primary}}>Fecha</TableCell>
                                <TableCell style={{fontWeight: 'bold', fontSize: '1rem', color: theme.palette.text.primary}}>Donante</TableCell>
                                <TableCell style={{fontWeight: 'bold', fontSize: '1rem', color: theme.palette.text.primary}}>Email</TableCell>
                                <TableCell align="right" style={{fontWeight: 'bold', fontSize: '1rem', color: theme.palette.text.primary}}>Importe</TableCell>
                                <TableCell style={{fontWeight: 'bold', fontSize: '1rem', color: theme.palette.text.primary}}>Método de Pago</TableCell>
                                <TableCell style={{fontWeight: 'bold', fontSize: '1rem', color: theme.palette.text.primary}}>Mensaje</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {donacionesRecientes.map((donacion) => (
                                <TableRow 
                                    key={donacion.idDonacion}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#f9f9f9' } }}
                                >
                                    <TableCell component="th" scope="row">
                                        {new Date(donacion.fecha).toLocaleDateString('es-ES', {
                                            day: '2-digit',
                                            month: '2-digit', 
                                            year: 'numeric'
                                        })}
                                    </TableCell>
                                    <TableCell>{donacion.nombreDonante}</TableCell>
                                    <TableCell style={{color: '#666'}}>{donacion.emailDonante}</TableCell>
                                    <TableCell align="right" style={{fontWeight: 'bold', color: '#2E7D32'}}>
                                        €{donacion.importe.toLocaleString()}
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            label={donacion.metodoPago} 
                                            size="small"
                                            style={{
                                                backgroundColor: donacion.metodoPago === 'TARJETA' ? '#e3f2fd' : '#f3e5f5',
                                                color: donacion.metodoPago === 'TARJETA' ? '#1976d2' : '#7b1fa2',
                                                fontWeight: '500'
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell style={{maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>
                                        {donacion.mensaje || 'Sin mensaje'}
                                    </TableCell>
                                </TableRow>
                            ))}
                            {donacionesRecientes.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" style={{padding: '2rem', color: '#666', fontStyle: 'italic'}}>
                                        No hay donaciones recientes para mostrar
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            
        </div>
  );
}


