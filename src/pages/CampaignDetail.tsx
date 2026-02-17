import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type {   CampanaDetail } from "../types/campana";
import { calculoProgreso, getCampanaById } from "../service/campanasService";
import { realizarDonacion } from "../service/donacionesService";
import Loader from "../components/Loader";
import LinearProgressWithLabel from "../components/ProgressBar";
import { Box, Button, Modal, Stepper, Step, StepLabel, TextField, FormControl, FormControlLabel, Radio, RadioGroup, Chip } from "@mui/material";
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CelebrationIcon from '@mui/icons-material/Celebration';
import CreditCardIcon from '@mui/icons-material/CreditCard';

import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { SiPaypal } from 'react-icons/si';
import React from "react";
import { aspectoModal } from "../components/BasicModal";
import { useTheme } from '@mui/material/styles';
import { useAlerts } from "../components/Alerts";


export default function CampaignDetail() {
    const theme = useTheme();
    const[campanaData, setCampanaData] = useState<CampanaDetail>({
        id: "",
        nombre: '',
        descripcion: '',
        objetivoRecaudacion: 0,
        recaudado: 0,
        estado: 'ACTIVA',
        fechaFinalizacion: null
    })
    const[error, setError] = useState<string | null>(null);
    const[isLoading, setIsLoading] = useState<boolean>(false);
    const {id} = useParams();
    const calculo = calculoProgreso(campanaData.recaudado, campanaData.objetivoRecaudacion);
    const navigate = useNavigate(); //me gusta mas esto que el popBack
    const [open, setOpen] = React.useState(false);
    const [activeStep, setActiveStep] = React.useState(0);
    const [donationData, setDonationData] = React.useState({
        nombre: '',
        email: '',
        cantidad: '',
        metodoPago: 'TARJETA' as 'TARJETA' | 'PAYPAL' | 'TRANSFERENCIA',
        mensaje: ''
    });
    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false);
        setActiveStep(0);
    };
    
    const steps = ['Datos personales', 'Método de pago', 'Nota personalizada'];
    
    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };
    
    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const {successAlert,errorAlert,warningAlert} = useAlerts();
    

    useEffect(() => {

        if (!id) return; 
        const fetchCampana = async () => {
            setIsLoading(true);
            try {
                const data = await getCampanaById(id);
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

    const handleSubmitDonation = async () => {
        if (!donationData.nombre || !donationData.email || !donationData.cantidad) {
                warningAlert('Por favor completa todos los campos obligatorios');
                return;
            } //recordar hacer modal de esto
        try {
            
            const donacion = await realizarDonacion(
                campanaData.id,
                parseFloat(donationData.cantidad),
                donationData.metodoPago,
                donationData.nombre,
                donationData.email,
                donationData.mensaje
            );
            
            console.log('Donación realizada:', donacion);
            
            const updatedData = await getCampanaById(id!);//lo del id! es para decirle a typescript que id no es null
            console.log('Datos actualizados:', updatedData);
            setCampanaData(updatedData);
            
            successAlert('¡Donación realizada exitosamente!');
            handleClose();
        } catch (error) {
            console.error('Error realizando donación:', error);
            errorAlert('Error al procesar la donación. Inténtalo de nuevo.');
        }
    }
        if (isLoading) {
            return <Loader />;
        }
        if (error) {
            return <div>{error}</div>;
        }
    return(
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
                            <span style={{fontSize: '0.875rem', fontWeight: '500', color: '#666'}}>Progreso</span>
                            <span style={{fontSize: '1rem', fontWeight: 'bold', color: calculo >= 100 ? '#4caf50' : '#1976d2'}}>{Math.round(calculo)}%</span>
                        </div>
                        <LinearProgressWithLabel value={calculo} displayValue={calculo} />
                        {calculo >= 100 && (
                            <div style={{marginTop: '0.5rem', padding: '0.5rem', backgroundColor: '#e8f5e8', borderRadius: '6px', textAlign: 'center'}}>
                                <span style={{fontSize: '0.875rem', color: '#4caf50', fontWeight: '500', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                    <CelebrationIcon style={{marginRight: '8px'}} /> ¡Objetivo alcanzado!
                                </span>
                            </div>
                        )}
                    </div>
                    <div className="boton-donacion-container" style={{width: '100%', marginTop: '1.5rem'}}>
                        <Button onClick={handleOpen} variant="contained" color="primary"size="large" fullWidth
                            style={{backgroundColor: '#4caf50',fontSize: '1.1rem',fontWeight: 'bold',padding: '4px 0',textTransform: 'none',borderRadius: '8px',boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)'}}
                        >
                            <FavoriteIcon style={{marginRight: '8px', fontSize: '1.1rem'}} /> Donar ahora
                        </Button>
                        <Modal open={open} onClose={handleClose} aria-labelledby="donation-modal">
                            <Box sx={aspectoModal}>
                                <h2 style={{margin: '0 0 2rem 0', textAlign: 'center', color: theme.palette.primary.main}}>Realizar Donación</h2>
                                
                                <Stepper activeStep={activeStep} nonLinear style={{marginBottom: '2rem'}}>
                                    {steps.map((label, index) => (
                                        <Step key={label}>
                                            <StepLabel 
                                                onClick={() => setActiveStep(index)}
                                                style={{cursor: 'pointer'}}
                                            >
                                                {label}
                                            </StepLabel>
                                        </Step>
                                    ))}
                                </Stepper>

                                {activeStep === 0 && (
                                    <div style={{padding: '1rem 0'}}>
                                        <h3 style={{marginTop: 0, color: theme.palette.text.secondary}}>Información personal</h3>
                                        <TextField fullWidth label="Nombre completo" variant="outlined" style={{marginBottom: '1rem'}}
                                            value={donationData.nombre}
                                            onChange={(e) => setDonationData({...donationData, nombre: e.target.value})}
                                        />
                                        <TextField fullWidth label="Email" type="email" variant="outlined"style={{marginBottom: '1rem'}}
                                            value={donationData.email}
                                            onChange={(e) => setDonationData({...donationData, email: e.target.value})}
                                        />
                                        <TextField fullWidth label="Cantidad a donar ($)" type="number" variant="outlined" placeholder="Ej: 50"
                                            value={donationData.cantidad}
                                            onChange={(e) => setDonationData({...donationData, cantidad: e.target.value})}
                                        />
                                    </div>
                                )}

                                {activeStep === 1 && (
                                    <div style={{padding: '1rem 0'}}>
                                        <h3 style={{marginTop: 0, color: theme.palette.text.secondary}}>Método de pago</h3>
                                        <FormControl component="fieldset">
                                            <RadioGroup 
                                                value={donationData.metodoPago} 
                                                onChange={(e) => setDonationData({...donationData, metodoPago: e.target.value as 'TARJETA' | 'PAYPAL' | 'TRANSFERENCIA'})}
                                                name="payment-method"
                                            >
                                                <FormControlLabel value="TARJETA" control={<Radio />} label={<span style={{display: 'flex', alignItems: 'center'}}><CreditCardIcon style={{marginRight: '8px'}} /> Tarjeta de crédito/débito</span>} 
                                                />
                                                <FormControlLabel value="PAYPAL" control={<Radio />} label={<span style={{display: 'flex', alignItems: 'center'}}><SiPaypal color="#000000" style={{marginRight: '8px'}} /> PayPal</span>} 
                                                />
                                                <FormControlLabel value="TRANSFERENCIA" control={<Radio />} label={<span style={{display: 'flex', alignItems: 'center'}}><AccountBalanceIcon style={{marginRight: '8px'}} /> Transferencia bancaria</span>} 
                                                />
                                            </RadioGroup>
                                        </FormControl>
                                    </div>
                                )}

                                {activeStep === 2 && (
                                    <div style={{padding: '1rem 0'}}>
                                        <h3 style={{marginTop: 0, color: theme.palette.text.secondary}}>Mensaje personal (opcional)</h3>
                                        <TextField fullWidth label="Escribe un mensaje de apoyo" multiline rows={4} variant="outlined" placeholder="Tu mensaje aparecerá en la lista de donaciones..."
                                            value={donationData.mensaje}
                                            onChange={(e) => setDonationData({...donationData, mensaje: e.target.value})}
                                        />
                                        <div style={{marginTop: '1rem', padding: '1rem', backgroundColor: theme.palette.background.default, borderRadius: '8px'}}>
                                            <h4 style={{margin: '0 0 0.5rem 0', color: theme.palette.text.primary}}>Resumen de donación</h4>
                                            <p style={{margin: '0.25rem 0', color: theme.palette.text.secondary}}>Campaña: {campanaData.nombre}</p>
                                            <p style={{margin: '0.25rem 0', color: theme.palette.text.secondary}}>Cantidad: ${donationData.cantidad || '0'}</p>
                                            <p style={{margin: '0.25rem 0', color: theme.palette.text.secondary}}>Método: {donationData.metodoPago}</p>
                                        </div>
                                    </div>
                                )}

                                <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '2rem'}}>
                                    <Button onClick={handleClose} style={{textTransform: 'none'}}
                                    >
                                        Cancelar
                                    </Button>
                                    <div>
                                        {activeStep > 0 && (
                                            <Button onClick={handleBack} style={{marginRight: '1rem', textTransform: 'none'}}
                                            >
                                                Atrás
                                            </Button>
                                        )}
                                        <Button variant="contained" onClick={activeStep === steps.length - 1 ? handleSubmitDonation : handleNext}
                                            style={{backgroundColor: activeStep === steps.length - 1 ? '#4caf50' : '#1976d2', textTransform: 'none',fontWeight: 'bold'
                                            }}
                                        >
                                            {activeStep === steps.length - 1 ? 
                                                <><FavoriteIcon style={{marginRight: '8px', fontSize: '1rem'}} /> Confirmar Donación</> : 'Siguiente'}
                                        </Button>
                                    </div>
                                </div>
                            </Box>
                        </Modal>
                    </div>
                </div> 
            </div>
            
        </div>
    );
}