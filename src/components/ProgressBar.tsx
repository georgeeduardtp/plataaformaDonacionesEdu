import { Box, LinearProgress, Typography } from "@mui/material";
import type { LinearProgressProps } from "@mui/material/LinearProgress";

export default function LinearProgressWithLabel(props: LinearProgressProps & { value: number; displayValue?: number }) {
    const barValue = Math.max(0, Math.min(props.value, 100));
    const label = props.displayValue ?? props.value;
    return (
        <Box sx={{ display: 'flex', alignItems: 'center' ,mt:1}}>
            <Box sx={{ width: '100%', mr: 1 }}>
                <LinearProgress variant="determinate" value={barValue} />
            </Box>
            <Box sx={{ minWidth: 35 }}>
                <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary' }}
                >{`${Math.round(label)}%`}</Typography>
            </Box>
        </Box>
    );
}