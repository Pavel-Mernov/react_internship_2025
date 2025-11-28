import Stack from "@mui/material/Stack";
import { Product, removeProduct, selectLikedProducts, selectProducts } from "../store/ProductStore";
import { useDispatch, useSelector } from "react-redux";
import {  useState } from "react";
import { ProductCard } from "./ProductCard";
import { Button, Pagination, SxProps, Typography } from "@mui/material";
import { LocalAppBar } from "./AppBar";
import { useNavigate } from "react-router-dom";


const ProductList : React.FC = () => {

    const [displayLikedOnly, setDisplayLikedOnly] = useState(false)

    const selector = displayLikedOnly ? selectLikedProducts : selectProducts

    const products = useSelector(selector) // display all or only liked products

    const navigate = useNavigate() // navigation to move to other pages

    const dispatch = useDispatch()

    const addProductButtonProps : SxProps = {
        marginLeft : '10px',
        marginTop : "10px",
        width : "25%"
    }

    const [page, setPage] = useState(1)

    const removeProductAction = (product : Product) => {
        dispatch(removeProduct(product))

        if (page == products.length) {
            setPage(page - 1)
        }
    }

    const paginationProps : SxProps = 
    { 
        marginTop : '0px'
    }



    try {
    if (products.length == 0 && displayLikedOnly) {
        setDisplayLikedOnly(false)
    }
    if (products.length == 0 && !displayLikedOnly) {
        return (
            <Stack >  
                <LocalAppBar />

                <Button sx={addProductButtonProps} variant="text" onClick={() => navigate('/create-product')}>Добавить товар</Button>

                
            </Stack>
        )
    }

    const curProduct = products[page - 1]

    const curProductId = curProduct.id

    console.log("cur product:" + JSON.stringify(curProduct) + " cur product id: " + curProductId)

    // open page about product info
    const openProductInfoPage = () => {
        

        navigate(`/products/${curProductId}`)
    }

    return <Stack >  
            <LocalAppBar />

            <Stack direction='row' spacing='2%' sx={{ margin : '50px' }}>
                <ProductCard 
                    key={curProductId} 
                    id={curProductId} 
                    onClick={openProductInfoPage} 
                    removeProduct={removeProductAction}
                />

                <Typography 
                    variant="h5" 
                    fontWeight={ !displayLikedOnly ? 'bold' : 'auto' } 
                    color={ displayLikedOnly ? 
                        'blue' : '#000' }
                    onClick={() => {
                        if (displayLikedOnly) {
                            setDisplayLikedOnly(false)
                            setPage(1)
                        }
                    }}
                >
                    Все
                </Typography>

                <Typography 
                    variant="h5"
                    fontWeight={ displayLikedOnly ? 'bold' : 'auto' } 
                    color={ (displayLikedOnly || products.filter(prod => prod.isLiked).length == 0) ? 
                        '#000' : 'blue' }
                    onClick={() => {
                        if (!displayLikedOnly) {
                            setDisplayLikedOnly(true)
                            setPage(1)
                        }
                    }}
                >
                    Избранные
                </Typography>
            </Stack>

            { products.length > 1 && 
            <Pagination
                sx={paginationProps}
                count={products.length}
                defaultPage={1}
                onChange={(_, newPage) => setPage(newPage)}
                >
            </Pagination>
            }

            <Button sx={addProductButtonProps} variant="text" onClick={() => navigate('/create-product')}>Добавить товар</Button>

            
        </Stack>
    }
    catch (err : any) {
        console.log(err as any)

        return <Typography variant='h3'>
            {err as any}
        </Typography>
    }
}

export default ProductList