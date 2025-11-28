
import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom"
import ProductList from "./component/ProductList"
import { Provider } from "react-redux"
import { productsCategoriesStore } from "./store/ProductStore"
import { ProductDetailPage } from "./component/ProductDetailPage"
import { UserPage } from "./component/UserPage"
import { PageNotFound } from "./component/PageNotFound"
import { AddProductPage } from "./component/AddProductPage"

function App() {

  return <Provider store={productsCategoriesStore}>
          <Router>
              <Routes>
                <Route path="/" element={<Navigate to = "/products" />} />
                <Route path="/products" element={<ProductList />} />
                <Route path="/create-product" element={<AddProductPage />} />
                <Route path="/products/:id" element={<ProductDetailPage />} />
                <Route path="/user" element={<UserPage />} />
                <Route path="/*" element={<PageNotFound />} />
              </Routes>
            </Router>
        </Provider> 
  
}

export default App
