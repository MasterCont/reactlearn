import {Route, Routes} from 'react-router-dom'
import {ProductPage} from "./components/pages/ProductsPage";
import {AboutPage} from "./components/pages/AboutPage";


function App() {

    return (
        <Routes>
            <Route path="/" element={<ProductPage />} />
            <Route path="/about" element={<AboutPage />} />
        </Routes>
    )
}

export default App;
