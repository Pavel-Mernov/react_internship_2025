import { Card, CardMedia, createTheme, SvgIcon,   SxProps, ThemeProvider, Typography } from "@mui/material";
import { IdType, Product, ProductState, selectProductById, updateProduct } from "../store/ProductStore";
import { useDispatch, useSelector } from "react-redux";
import { Key, useState } from "react";
import noPhoto from "../assets/noPhoto.png"
import cross from "/cross.svg"

interface ProductCardProps { 
  key : Key,
  id : IdType,
  onClick : () => void,
  removeProduct : (product : Product) => void, 
}



type HeartIconProps = { 
  sx ?: {
    transform ?: string,
  }, 
  filled ?: boolean, 
  onClick ?: () => void,
  onMouseEnter ?: () => void, 
  onMouseLeave ?: () => void 
}

function HeartIcon(props : HeartIconProps) {
  const { filled, onMouseEnter, onMouseLeave, onClick, sx } = props



  return (
    <SvgIcon
      viewBox="0 0 24 24"
      onClick={onClick}
      sx={{
        width: 40,
        height: 40,
        fill: filled ? "red" : "white",
        stroke: "black",
        strokeWidth: '1px',
        
        transform : sx?.transform
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <path d="M12 21.35l-1.45-1.32C5 15 2 12 2 8.5
               2 6 4 4 6.5 4
               c1.74 0 3.41 1 4.22 2.44
               C11.09 5 12.76 4 14.5 4
               17 4 19 6 19 8.5
               c0 3.5 -3 6.5 -8.55 11.54z" />
    </SvgIcon>
  );
}



export const ProductCard : React.FC<ProductCardProps> = ({ id, onClick, removeProduct }) => {
    const dispatch = useDispatch()

    console.log("Id: " + id)

    const product = useSelector((state : ProductState) => selectProductById(state, id))

    const [isMouseEntered, setMouseEntered] = useState(false) // to detect whether the card should transform

    const [isMouseEnteredCross, setMouseEnteredCross] = useState(false) // to detect whether the cross should transform

    const [isliked, setliked] = useState((product?.isLiked) ? true : false)

    const [isMouseEnteredHeart, setMouseEnteredHeart] = useState(false)

    //console.log('is Liked: ' + isliked)

    const onCardClick = () => {
      if (isMouseEnteredCross || isMouseEnteredHeart) {
        return
      }

      onClick()
    }

    const cardStyles : SxProps = { 
        zIndex : 0,
        position : 'relative' as const,
        padding : '20px', 
        maxHeight : window.innerHeight - 180,
        marginTop : '30px',
        marginLeft : '20px',
        width : '750px',
        transform : isMouseEntered ? 'scale(1.03)' : 'scale(1)', // scale(1.1) is too big
        //overflowY : 'scroll',
      }

      const cardTheme = createTheme({
        palette:  {
          primary : {main: '#7F7F7F'},
          background : {paper: '#CFCFCF'},
        }
    })

    

      const ImageStyle : SxProps = 
      { 
        left : 0, 
        padding: "1em 1em 0 1em", 
        objectFit: "contain" 
      }

      

    if (!product || Object.keys(product).length == 0 ) { // product != {}
      return <ThemeProvider theme={cardTheme}>
        <Card 
          component='div'
          onClick={onCardClick}
          sx={cardStyles}  
          onMouseEnter={() => setMouseEntered(true)}
          onMouseLeave={() => setMouseEntered(false)}
          >
            <Typography fontStyle={'bold'} variant="h2">Товар не найден</Typography>
        </Card>
      </ThemeProvider>
    }

    console.log(JSON.stringify(product))

    const imgSource = "" // product.imageSource

    const changeLiked = () => {
      setliked(!isliked)

      const updatedProduct = { ...product, isLiked : !isliked, }

      console.log(JSON.stringify(updatedProduct))

      dispatch(updateProduct(updatedProduct))
    }
    
      return <ThemeProvider theme={cardTheme}>
        <Card 
          component='div'
          onClick={onCardClick}
          sx={cardStyles}  
          onMouseEnter={() => setMouseEntered(true)}
          onMouseLeave={() => setMouseEntered(false)}
          >
            <CardMedia 
              image={ cross }
              onClick={() => removeProduct(product)}
              onMouseEnter={() => setMouseEnteredCross(true)}
              onMouseLeave={() => setMouseEnteredCross(false)}
              sx={{
                transform : isMouseEnteredCross ? 'scale(1.1)' : 'scale(1)',
                
                width : '40px',
                height : '40px',
              }}
            />

            <Typography fontStyle={'bold'} variant="h2">{ product.id ?
              product.id.length > 25 ? product.id.slice(0, 22) + "..." : product.id : 
                'Без названия'
              }</Typography>
            
            <CardMedia 
                component="img"
                height="150px"
                width="250px"
                
                image={(imgSource == undefined || imgSource.trim().length == 0) ? noPhoto : imgSource}
                sx={ImageStyle}
            />
        
            {
              (product.tags.length) && 

                <Typography variant="h4">Тэги:</Typography>
            }
            
            {
              (product.tags.length > 0) &&
                <Typography variant="h6">{product.tags[0]}</Typography>
            }
            
            
    
            <HeartIcon
              filled={isliked} 
              onClick={changeLiked} 
              sx={{
                transform : isMouseEnteredHeart ? 'scale(1.05)' : 'scale(1)'
              }}
              onMouseEnter={() => setMouseEnteredHeart(true)}
              onMouseLeave={() => setMouseEnteredHeart(false)}
            />

            
        </Card>
        
        </ThemeProvider>
}