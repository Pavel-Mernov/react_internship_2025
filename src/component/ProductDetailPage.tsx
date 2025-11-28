import { Button, CardMedia, Stack, SxProps, Typography } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { IdType, ProductState, removeProduct, selectProductById } from "../store/ProductStore";
import { LocalAppBar } from "./AppBar";
import noPhoto from "../assets/noPhoto.png"


export const ProductDetailPage : React.FC = () => {
    const { id } = useParams()

    if (!id) {
        return (
            <Stack>
                <LocalAppBar />

                <Typography variant="h3">Товар не найден.</Typography>
            </Stack>
        )
    }

    const givenId = id as unknown as IdType

    const product = useSelector((state : ProductState) => selectProductById(state, givenId))

    if (!product) {
        return (
            <Stack>
                <LocalAppBar />

                <Typography variant="h3">Товар не найден.</Typography>
            </Stack>
            
        )
    }    

    const imgSource = "" // product.imageSource

    
    const imageStyle : SxProps = 
          { 
            left : 0, 
            padding: "1em 1em 0 1em", 
            objectFit: "contain" 
          }

    const navigate = useNavigate()

    const BackToProductsList = () => {
        navigate("/products")
    }

    const dispatch = useDispatch()

    const HandleRemoveProduct = () => {
        dispatch(removeProduct(product))
        navigate("/products")
    }

    

    

    return (
        <Stack sx={{marginTop : '50px'}}>
            <LocalAppBar />

            <Stack sx={{marginLeft : '20px'}}>
                <Button 
                    sx={{width : '230px'}}
                    variant="text" 
                    onClick={BackToProductsList}
                    >Назад к списку</Button>

                <Typography fontStyle={'bold'} variant="h2">
                    {product.id.length > 25 ? product.id.slice(0, 22) + "..." : product.id}</Typography>
                
                <CardMedia 
                    component="img"
                    height="300px"
                    width="500px"
                    
                    image={(imgSource == undefined || imgSource.trim().length == 0) ? noPhoto : imgSource}
                    sx={imageStyle}
                />
            
                <Typography sx={{marginTop : '30px'}} variant="h5">Категория:</Typography>
                
                
                {
                    (product.tags.length > 0) &&
                        <Typography sx={{marginTop : '30px'}} variant="h4">Тэги:</Typography>
                }
                
                {
                    product.tags.map((tag, id) => {
                        return <Typography key={`tag ${id}`} variant="h6">{tag}</Typography>
                    })
                }
                

                

                

                <Button 
                    variant="outlined" 
                    sx={{marginTop : '30px', marginBottom : '20px'}}
                    onClick={HandleRemoveProduct}
                    >Удалить товар</Button>
            </Stack>

            
        </Stack>
    )
}