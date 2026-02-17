import { CircularProgress, LinearProgress, Stack } from "@mui/material";

export default function Loader() {
    return(
        <Stack justifyContent="center" alignItems="center" style={{height: '100vh'}}>
            <LinearProgress style={{width: '100%',position: 'absolute', top: "4.9rem"}} />
            <CircularProgress />
        </Stack>
    );
}