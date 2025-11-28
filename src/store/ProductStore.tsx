import { configureStore, createSelector, createSlice } from "@reduxjs/toolkit"

import avatarImage from "../assets/avatar.jpg"

export type IdType = string | number

export type Product = {
    id : string,
    tags : string[],
    isLiked ?: boolean,
    imageSourse : string,
}
/*
{
    id : IdType,
    name : string,
    // categoryID : IdType,
    description : string,
    imageSource ?: string,
    isLiked ?: boolean,
    price : number,
    count : number,
}
*/

export interface User {
    id : IdType,
    name : string,
    email : string,
    city : string, // instead of group
    avatarImageSource ?: string
}

export interface ProductState {
    users : User[],
    products : Product[],

}

export const generateNewId = (idList : ( string | number )[] = []) => {
    const maxId = Math.max(...(idList.map(id => id as unknown as number)) )

    return (maxId + 1).toString()
}

const defaultUser =         {
            id: 0,
            name: "Павел Мернов",
            email: "pkmernov@pmernov.ru",
            city: "Москва",
            avatarImageSource: avatarImage
        }

        
const EmptyState : ProductState = {
    products: [],
    users : [
        defaultUser,
    ]
}
    

function getRandom<T>(count : number, arr: T[]): T[] {
  const copy = [...arr]

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }

  const result = []
  for (let i = 0; i < count && i < copy.length; i++) {
    result.push(copy[i])
  }

  return result
}


async function loadInitialState() {

    try {
    const res = await fetch('https://dog.ceo/api/breeds/list/all', {
        method : 'GET',
    });
    const result = await res.json();

    const { message } = result

    const keys = Object.keys(message)

    const selectedKeys = getRandom(12, keys) // getting really random keys

    const values = await selectedKeys.map(async key => { 
        
        const imageSourse = await fetch(`https://dog.ceo/api/breed/${key}/images`, {
        method : 'GET',
    }).then(resp => resp.json())

    .then(res => res.message[0])

    // console.log(imageSourse)
    

        const product : Product = { 
            id : key, 
            tags : (message[key] as string[]),
            imageSourse
            // image
        }

        console.log(JSON.stringify(product))

        return product
    })

  console.log(JSON.stringify(values))
  return values
    }
    catch  {
        return [] as Product[]
    }
}

/*
const InitialState : ProductState =
{
    users : [
        defaultUser,
    ],

    products: [
        {
            id: 0,
            name: "брюки мужские",
            // categoryID: 3,
            description : "Хотите купить брюки - покупайте мужскую коллекцию 2025.",
            imageSource : trousers,
            price : 3999,
            count : 5,
        },
        {
            id: 1,
            name: "куртка мужская зимняя",
            // categoryID: 1,
            description: "Покупайте мужскую зимнюю одежду",
            imageSource: menWinterCoat,
            price : 6249,
            count : 10,
        },
        {
            id: 2,
            name: "Кроссовки мужские",
            // categoryID: 2,
            description: "Кроссовки мужские",
            imageSource: "",
            price : 2599,
            count : 3,
        },
        {
            id: 3,
            name: "Ботинки мужские зимние",
            // categoryID: 2,
            description: "Покупайте мужские зимние ботинки!",
            imageSource: menWinderBoots,
            price : 6299,
            count : 20,
        },
        {
            id: 4,
            name: "Парка женская зимняя",
            // categoryID: 1,
            description: "Покупайте женскую зимнюю парку с натуральным мехом",
            imageSource: womenWinterParka,
            price : 29999,
            count : 3,
        },
        {
            id: 5,
            name: "Сапоги женские зимние",
            // categoryID: 2,
            description : "Покупайте женские сапоги. Пусть они дополнять ваш образ",
            count : 4,
            price : 2199,
        },
        {
            id: 6,
            name: "Брюки женские",
            // categoryID: 3,
            description: "Покупайте брюки! Они дополнят ваш образ",
            price: 3599,
            count: 0
        }
    ],
    
}
*/

const preloadedState = await loadInitialState()

export const StoreState : ProductState = {
    products : preloadedState as Product[],
    users : [ defaultUser ]
} 

interface ProductAction {
    payload : Product
}

const addProductAction = (state : ProductState, action : ProductAction) => {
    const product = action.payload
    const productId = product.id

    const productList = state.products

    if (productList.filter(product => product.id === productId).length == 0) {
        state.products = [...productList, product]
    }
}

const updateProductAction = (state : ProductState, action : ProductAction) => {
    const product = action.payload
    const givenId = product.id

    const index = state.products.findIndex((product : Product) => product.id === givenId)

    if (index != -1) {
        state.products[index] = product
    }
}

const removeProductAction = (state : ProductState, action : ProductAction) => {
    const { id } = action.payload

    state.products = state.products.filter(product => product.id != id)
}


export const selectProducts = (state : ProductState) => {
    return state.products
}


export const selectDefaultUser = (state : ProductState) => {
    return state.users[0]
}

export const selectLikedProducts = createSelector(
    [selectProducts],
    (products) => products.filter(prod => prod.isLiked) 
)


export const selectProductById = (state : ProductState, id : IdType) => {
    return state.products.find(prod => prod.id == id)
}

const ProductSlice = createSlice({
    name: "product",
    initialState : EmptyState,
    
    reducers: {
        addProduct : addProductAction,
        updateProduct : updateProductAction,
        removeProduct : removeProductAction,
    },
    
    selectors : {
        selectProducts,
        selectDefaultUser,
        selectLikedProducts,
        selectProductById,
    }
})

export const { 
    addProduct,  
    removeProduct, 
        
    updateProduct,
     
} = ProductSlice.actions

export const productsCategoriesStore = configureStore(
    {
        reducer : ProductSlice.reducer,
        preloadedState : StoreState,
    }
)

