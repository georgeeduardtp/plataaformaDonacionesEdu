import '@mui/material/styles';
//aqui creo paletas personalizadas para el tema de MUI
declare module '@mui/material/styles' {
  interface Palette {
    status: {
      active: string;
      inactive: string;
    };
  }

  interface PaletteOptions {
    status?: {
      active?: string;
      inactive?: string;
    };
  }
}