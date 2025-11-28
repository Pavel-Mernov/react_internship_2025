import { useSelector } from "react-redux"
import { selectDefaultUser } from "../store/ProductStore"
import { CardMedia, Stack, SxProps, Typography } from "@mui/material"
import { LocalAppBar } from "./AppBar"
import noPhoto from "../assets/noPhoto.png"

export const UserPage : React.FC = () => {
    const user = useSelector(selectDefaultUser)

    const imgSource = user.avatarImageSource

    const imageStyle : SxProps = { 
        left : 0, 
        padding: "1em 1em 0 1em", 
        objectFit: "contain" 
    }

    return (
        <Stack sx={{marginTop : '50px'}}>
            <LocalAppBar />

            <Stack sx={{marginLeft : '20px'}}>

                <Typography fontStyle={'bold'} variant="h2">{user.name.length > 25 ? user.name.slice(0, 22) + "..." : user.name}</Typography>
                
                <CardMedia 
                    component="img"
                    height="300px"
                    width="500px"
                    
                    image={(imgSource == undefined || imgSource.trim().length == 0) ? noPhoto : imgSource}
                    sx={imageStyle}
                />
            
                <Typography sx={{marginTop : '30px'}} variant="h5">Email:</Typography>
                
                <Typography variant="h6">{user.email}</Typography>

                <Typography sx={{marginTop : '30px'}} variant="h5">Город:</Typography>
                
                <Typography sx={{marginBottom : '10px'}} variant="h6">{user.city}</Typography>
                
            </Stack>

        </Stack>
    )
}