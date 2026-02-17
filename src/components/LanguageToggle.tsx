import { IconButton, Tooltip } from '@mui/material';
import { Language } from '@mui/icons-material';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageToggle() {
    const { language, toggleLanguage } = useLanguage();

    return (
        <Tooltip title={`Cambiar a ${language === 'es' ? 'English' : 'Español'}`}>
            <IconButton
                onClick={toggleLanguage}
                color="inherit"
                size="small"
                sx={{
                    '&:hover': {
                        color: 'primary.main'
                    }
                }}
            >
                <Language />
                <span style={{ fontSize: '0.75rem', marginLeft: '4px', textTransform: 'uppercase' }}>
                    {language}
                </span>
            </IconButton>
        </Tooltip>
    );
}