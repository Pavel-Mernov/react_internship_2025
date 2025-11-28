import { Button,  Stack, SxProps, TextField } from "@mui/material";
import React, { ChangeEvent, useState } from "react";
import { addProduct, Product, } from "../store/ProductStore";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LocalAppBar } from "./AppBar";



export const AddProductPage : React.FC = () => {
    
    const navigate = useNavigate()

    const onClose = () => {
        navigate('/')
    }

    const ContentInnerStackSx : SxProps = {
        overflowY : 'auto',
        top : "20px",
        // alignSelf : 'center',
        padding : '15px',
        height : '450px',
        width: '540px'
    }

    const dispatch = useDispatch()

    const [name, setName] = useState("")
    const [nameError, setNameError] = useState(false)

    const changeName = (e : ChangeEvent<HTMLInputElement>) => {
        setNameError(false)
        setName(e.target.value)
    }

    

    const [tag, setTag] = useState("")
    const [tagError, setTagError] = useState(false)


    const changeTag = (e : ChangeEvent<HTMLInputElement>) => {
        setTagError(false)
        setTag(e.target.value)
    }



    


    const isValid = () => { // if html form is valid

        /*
        if (id.trim().length == 0) {
            setIdCaption("Артикул не может быть пустым")
            return false
        }
            */
        

        /*
        // filter allIds such as equal to input ids
        const filteredProductIds = productIds.filter(curId => curId == id)

        if (filteredProductIds.length != 0) {
            
            setIdCaption("Артикул должен быть уникален")
            return false
        }
            */
        
        if (name.trim().length == 0) {
            setNameError(true)
            return false
        }

        if (tag.trim().length == 0) {
            setTagError(true)
            return false
        }


        return true
    }

    const Submit = () => {
        
        if (isValid()) {
            const newProduct : Product = {
                id: name.trim(),
                imageSourse : "",
                // categoryID: category.id,
                tags : []
            }

            dispatch(addProduct(newProduct))

            onClose()
        }
    }

    return <Stack sx={{ width : '100%' }} alignContent='center' alignItems='center'>

        <LocalAppBar />

          
            

            <Stack component="div" sx={ContentInnerStackSx} spacing={'20px'}>

                <Button 
                    sx={{ marginTop : '50px' }}
                    variant='text' 
                    onClick={onClose}
                    >
                        На Главную
                </Button>              

                <TextField 
                    label="Введите название породы"
                    variant="outlined"
                    value={name}
                    onChange={changeName}
                    error={nameError}
                    helperText={nameError ? "Название не может быть пустым" : ""}
                    />   

                

                <TextField 
                    label="Введите тэг"
                    variant="outlined"
                    value={tag}
                    onChange={changeTag}
                    error={tagError}
                    
                    helperText={tagError ? "Описание товара не может быть пустым" : ""}
                    />    

                 

                   

                <Button 
                    variant='contained' 
                    sx={{ background : '#7FAF7F' }} 
                    onClick={Submit}
                    >
                        Добавить товар
                    </Button>                         
            </Stack>
            
            
        </Stack>
    //</Stack>
}