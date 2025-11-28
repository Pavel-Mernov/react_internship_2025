import React from "react";
import { LocalAppBar } from "./AppBar";
import { Stack, Typography } from "@mui/material";


export const PageNotFound : React.FC = () => {
    return (
        <Stack>
            <LocalAppBar />
            
            <Typography variant="h2">Страница не найдена</Typography>
        </Stack>
    )
}