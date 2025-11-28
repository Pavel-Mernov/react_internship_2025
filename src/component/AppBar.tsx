import { AppBar, createTheme, ThemeProvider, Toolbar, Typography } from "@mui/material"

import { Link } from "react-router-dom"

export const LocalAppBar : React.FC = () => {
    const greenTheme = createTheme({
        palette:  {
          primary : {main: '#7FAF7F'},
          secondary : {main: '#CFFFCF'},
        }
      })
      
    return <ThemeProvider theme={greenTheme}>
        <AppBar color="primary">
            <Toolbar variant="dense">
                <Link to={`/products`}>
                    <Typography variant="h6" marginLeft={'50px'} color="inherit" component="div">
                        Товары
                    </Typography>
                </Link>

                <Link to={`/create-product`}>
                    <Typography variant="h6" marginLeft={'50px'} color="inherit" component="div">
                        Добавить товар
                    </Typography>
                </Link>
              
              
              
              <Link to={`/user`}>
                <Typography variant="h6" marginLeft={'50px'} color="inherit" component="div">
                    Личный кабинет
                </Typography>
              </Link>
              
          </Toolbar>
          </AppBar>
    </ThemeProvider>
        
}