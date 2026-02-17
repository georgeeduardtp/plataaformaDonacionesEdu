import { useEffect, useState } from "react";
import {  type CampanaDetail, type CampanaResume } from "../../types/campana";
import { crearCampana, editCampana, finalizarCampana, getMisCampanas, getMisCampanasById } from "../../service/misCampanasService";
import { authService } from "../../service/authService";
import Loader from "../../components/Loader";
import { Box, Button, Card, Chip, Divider, Input, Modal, TextField } from "@mui/material";
import { calculoProgreso } from "../../service/campanasService";
import LinearProgressWithLabel from "../../components/ProgressBar";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import React from "react";
import { aspectoModal } from "../../components/BasicModal";
import { useTheme } from '@mui/material/styles';
import { useAlerts } from "../../components/Alerts";

export default function MisCampanas() {
    const theme = useTheme();
    const [misCampanas,setMisCampanas]=useState<CampanaResume[]>([]);
    const { successAlert, errorAlert } = useAlerts();
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState<string>("");
     const [hovered, setHovered] = useState<number | null>(null);
     const [open, setOpen] = React.useState(false);
     const [openNueva, setOpenNueva] = React.useState(false);
    const[campanaById,setCampanaById]=useState<CampanaDetail>({
        id:"",
        nombre:"",
        descripcion:"",
        objetivoRecaudacion:0,
        recaudado:0,
        estado:"ACTIVA",
        fechaFinalizacion:null
     });

    const[nuevaCampana,setNuevaCampana]=useState({
        nombre:"",
        descripcion:"",
        objetivoRecaudacion:0
     });

    useEffect(()=>{
        const token = authService.getToken();
        console.log("Token disponible:", !!token);
        console.log("Token valor:", token?.substring(0, 20) + "..."); // Solo los primeros caracteres por seguridad
        getMisCampanas().then(campanas=>{
            setMisCampanas(campanas);
            setLoading(false);
        }).catch(error=>{
            console.error("Error al obtener mis campañas:", error);
            setError("Error al obtener mis campañas");
            setLoading(false);
        });
    },[]);

    const handleOpen = async (campanaId: string) => {
        try {
            const data = await getMisCampanasById(campanaId);
            setCampanaById(data);
            setOpen(true);
        } catch (err) {
            console.error("Error al cargar la campaña:", err);
            setError('Error al cargar la campaña');
        }
    };
    const handleClose = () => {
        setOpen(false);
    };

    const handleOpenNueva = () => {
        setOpenNueva(true);
        setNuevaCampana({
            nombre:"",
            descripcion:"",
            objetivoRecaudacion:0
        });
    };

    const handleCloseNueva = () => {
        setOpenNueva(false);
    };


    const handleEditCampana = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const idCampana = campanaById.id;
            let updateCampana = await editCampana(  //he tenido que usar variable para luego cambiar el valor
                idCampana,
                campanaById.nombre, 
                campanaById.descripcion, 
                campanaById.objetivoRecaudacion, 
                campanaById.estado === "FINALIZADA" ? "ACTIVA" : campanaById.estado,
                campanaById.fechaFinalizacion
            );

            if (campanaById.estado === 'FINALIZADA') {
            const infoFinalizacion = await finalizarCampana(idCampana);
            
            
            updateCampana = { ...updateCampana, ...infoFinalizacion };
        }
            
            const updatedCampanas = misCampanas.map(campana => 
                campana.id === updateCampana.id ? updateCampana : campana
            );
            setMisCampanas(updatedCampanas);
            setOpen(false);
            
            await successAlert(
                `La campaña "${updateCampana.nombre}" ha sido actualizada exitosamente.`,
                '¡Campaña actualizada!'
            );
            
            console.log("Campaña editada exitosamente:", updateCampana);
        } catch (error) {
            console.error("Error al editar campaña:", error);
            
            const errorMessage = error instanceof Error ? error.message : 'Error al editar la campaña. Por favor, inténtalo de nuevo.';
            await errorAlert(errorMessage, 'Error al editar campaña');
        }
    }

    const handleCrearCampana = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const campanaCreada = await crearCampana(
                nuevaCampana.nombre,
                nuevaCampana.descripcion,
                nuevaCampana.objetivoRecaudacion
            );
            
            
            setMisCampanas(prevCampanas => [...prevCampanas, campanaCreada]); //con esto agrego la nueva campaña al estado
            setOpenNueva(false);
            
            await successAlert(
                `La campaña "${campanaCreada.nombre}" ha sido creada exitosamente.`,
                '¡Campaña creada!'
            );
            
            console.log("Campaña creada exitosamente:", campanaCreada);
        } catch (error) {
            console.error("Error al crear campaña:", error);
            
            const errorMessage = error instanceof Error ? error.message : 'Error al crear la campaña. Por favor, inténtalo de nuevo.';
            await errorAlert(errorMessage, 'Error al crear campaña');
        }
    }

    if (loading) return <Loader />;
    if (error) return <div>Error: {error}</div>;
        
    return (
        <div style={{padding:"2rem"}}>
            <div style={{display:"flex" , flexDirection:"row",marginBottom:"2rem", justifyContent:"space-between", alignItems:"center"}}>
                <div style={{display:"flex",flexDirection:"column",flex:1}}>
                    <h1 style={{marginBottom:0,marginTop:"0.5rem", color: theme.palette.text.primary}}>Mis Campañas</h1>
                    <p style={{marginBottom:"0rem", color: theme.palette.text.secondary}}>Aquí puedes ver y gestionar tus campañas de donación.</p>
                </div>
                <div style={{display:"flex", alignItems:"center"}}>
                    <Button onClick={handleOpenNueva} variant="contained" startIcon={<AddOutlinedIcon />} sx={{backgroundColor: 'primary', '&:hover': {backgroundColor: 'primary.dark',color:"white"}, marginTop: '1rem', marginBottom: '1rem'}}>
                        Nueva Campaña
                    </Button>
                </div>
            </div>
            <Divider style={{marginBottom:"2rem"}}/>
            <div>
                {misCampanas.length === 0 ? (
                    <p style={{color: theme.palette.text.secondary}}>No tienes campañas creadas.</p>
                ) : (
                    <div style={{display: "grid", gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem'}}>
                         {misCampanas.map((campana, i) => (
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
                                <div style={{display:"flex",flexDirection:"row",justifyContent:"space-between",gap:"0.5rem",marginTop:"1rem",alignItems:"center"}}>
                                    <Button href={`/mis-campanas/${campana.id}`} variant="contained" sx={{fontSize:"0.635rem",backgroundColor: 'primary', marginTop: '1rem', '&:hover': {backgroundColor: 'primary.dark',color:"white"}}}>
                                        <InfoOutlinedIcon style={{ marginRight: '0.5rem' }} />
                                            Ver Detalles
                                    </Button>
                                    <Button onClick={() => handleOpen(campana.id)} variant="outlined" sx={{fontSize:"0.635rem",backgroundColor: 'primary', marginTop: '1rem', '&:hover': {backgroundColor: 'primary.dark',color:"white"}}}>
                                        <EditOutlinedIcon style={{ marginRight: '0.5rem' }} />
                                        Editar Campaña
                                    </Button>
                                </div>

                            
                            </div>
                        </Card>
                    ))}
                    </div>
                )}
            </div>
            
            {/* Modal fuera del map */}
            <Modal open={open} onClose={handleClose} aria-labelledby="modal-modal-title" aria-describedby="modal-modal-description">
                <Box sx={aspectoModal}>
                    <h2 id="modal-modal-title" style={{ color: theme.palette.text.primary }}>Editar Campaña</h2>
                    <form onSubmit={(e) => handleEditCampana(e)} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                        <Input type="text" placeholder="Nombre" value={campanaById.nombre} onChange={(e) => setCampanaById({...campanaById, nombre: e.target.value})} required style={{padding: '12px 16px', borderRadius: '8px', border: `1px solid ${theme.palette.divider}`, fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary}} />
                        <TextField multiline rows={4} placeholder="Descripción" value={campanaById.descripcion} onChange={(e) => setCampanaById({...campanaById, descripcion: e.target.value})} required inputProps={{ maxLength: 500 }} helperText={`${campanaById.descripcion.length}/500 caracteres`} style={{padding: '12px 16px', borderRadius: '8px', border: `1px solid ${theme.palette.divider}`, fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', minHeight: '80px', resize: 'vertical', fontFamily: 'inherit', backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary}} />
                        <label style={{fontWeight: 'bold', color: theme.palette.text.primary}}>Objetivo de Recaudación</label>
                        <Input type="number" placeholder="Objetivo de Recaudación" value={campanaById.objetivoRecaudacion} onChange={(e) => setCampanaById({...campanaById, objetivoRecaudacion: Number(e.target.value)})} required style={{padding: '12px 16px', borderRadius: '8px', border: `1px solid ${theme.palette.divider}`, fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary}} />
                        <select value={campanaById.estado} onChange={(e) => {console.log("Cambiando estado a:", e.target.value); setCampanaById({...campanaById, estado: e.target.value as 'ACTIVA' | 'FINALIZADA'});}} required style={{padding: '12px 16px', borderRadius: '8px', border: `1px solid ${theme.palette.divider}`, fontSize: '16px', outline: 'none', backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary, cursor: 'pointer', transition: 'border-color 0.3s'}}>
                            <option value="ACTIVA">🟢 ACTIVA</option>
                            <option value="FINALIZADA">🔴 FINALIZADA</option>
                        </select>
                        <Input type="datetime-local" placeholder="Fecha de Finalización" value={campanaById.fechaFinalizacion ? campanaById.fechaFinalizacion.slice(0, 16) : ''} onChange={(e) => {console.log("Cambiando fecha a:", e.target.value); setCampanaById({...campanaById, fechaFinalizacion: e.target.value ? new Date(e.target.value).toISOString() : null});}} style={{padding: '12px 16px', borderRadius: '8px', border: `1px solid ${theme.palette.divider}`, fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', cursor: 'pointer', backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary}} />
                        <Button type="submit" variant="contained" sx={{backgroundColor: 'primary', '&:hover': {backgroundColor: 'primary.dark',color:"white"}, marginTop: '1rem', padding: '12px', fontSize: '16px', fontWeight: 'bold'}}>
                            <SaveOutlinedIcon sx={{ mr: 1 }} />
                             Guardar Cambios
                        </Button>
                    </form>
                </Box>
            </Modal>

            {/* Modal para Nueva Campaña */}
            <Modal open={openNueva} onClose={handleCloseNueva} aria-labelledby="modal-nueva-titulo" aria-describedby="modal-nueva-descripcion">
                <Box sx={aspectoModal}>
                    <h2 id="modal-nueva-titulo" style={{ color: theme.palette.text.primary }}>Crear Nueva Campaña</h2>
                    <form onSubmit={(e) => handleCrearCampana(e)} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                        <Input type="text" placeholder="Nombre de la campaña" value={nuevaCampana.nombre} onChange={(e) => setNuevaCampana({...nuevaCampana, nombre: e.target.value})} required style={{padding: '12px 16px', borderRadius: '8px', border: `1px solid ${theme.palette.divider}`, fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary}} />
                        <TextField multiline rows={4} placeholder="Descripción de la campaña" value={nuevaCampana.descripcion} onChange={(e) => setNuevaCampana({...nuevaCampana, descripcion: e.target.value})} required inputProps={{ maxLength: 500 }} helperText={`${nuevaCampana.descripcion.length}/500 caracteres`} style={{padding: '12px 16px', borderRadius: '8px', border: `1px solid ${theme.palette.divider}`, fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', minHeight: '80px', resize: 'vertical', fontFamily: 'inherit', backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary}} />
                        <label style={{fontWeight: 'bold', color: theme.palette.text.primary}}>Objetivo de Recaudación</label>
                        <Input type="number" placeholder="Objetivo de recaudación (CLP)" value={nuevaCampana.objetivoRecaudacion} onChange={(e) => setNuevaCampana({...nuevaCampana, objetivoRecaudacion: Number(e.target.value)})} required style={{padding: '12px 16px', borderRadius: '8px', border: `1px solid ${theme.palette.divider}`, fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary}} />
                        <Button type="submit" variant="contained" sx={{backgroundColor: 'primary', '&:hover': {backgroundColor: 'primary.dark',color:"white"}, marginTop: '1rem', padding: '12px', fontSize: '16px', fontWeight: 'bold'}}><AddOutlinedIcon sx={{ mr: 1 }} />Crear Campaña</Button>
                    </form>
                </Box>
            </Modal>
        </div>
    );
}