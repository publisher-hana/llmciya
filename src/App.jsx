import { Route,  HashRouter as Router, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from './common/Layout'
import DataList from './pages/DataList'
import Tour from "./pages/Tour";
import Destination from "./pages/Destination";
import Blog from "./pages/Blog";
import Shop from "./pages/Shop";
function App() {

  return (
    <Router>
      <Routes>
        <Route path ="/" element={
          <Layout>
            <Home />
          </Layout>
        } />
        <Route path ="/datalist/:id" element={
          <Layout>
            <DataList />
          </Layout>
        } />
        <Route path ="/tour" element={
          <Layout>
            <Tour />
          </Layout>
        } />
        <Route path ="/destination" element={
          <Layout>
            <Destination />
          </Layout>
        } />
        <Route path ="/blog" element={
          <Layout>
            <Blog />
          </Layout>
        } />
         <Route path="/shop" element={
          <Layout>
            <Shop />
          </Layout>
        } />
      </Routes>
  </Router>
  )
}

export default App