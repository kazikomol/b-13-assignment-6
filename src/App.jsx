import {  useState } from 'react'
import './App.css'
import CardHome from './Components/Card/CardHome'
import Banner from './Components/Homepage/Banner/Banner'
import Numbers from './Components/Homepage/Numbers/Numbers'
import NavBar from './Components/NavBar/NavBar'
import Cart from './Components/Card/Cart'
import { ToastContainer } from 'react-toastify'
import Started from './Components/Homepage/Started/Started'
import Pricing from './Components/Homepage/Pricing/Pricing'
import Ending from './Components/Ending/Ending'
import Footer from './Components/Footer/Footer'

const setProductsData = async () =>{
  const res= await fetch("/data.json") 
  return res.json()
}

const products= setProductsData();



function App() {
 const [activeTab,setActiveTab] = useState("cardHome");
console.log(activeTab)
const [carts,setCarts] = useState([]);
console.log(carts);
 

  return (

    

    <>
    <div className='container mx-auto'>
      
      <NavBar></NavBar>
    <Banner></Banner>

    <Numbers></Numbers>
    <div className='text-center pt-10'>
                <h2 className='text-5xl font-bold'>Premium Digital Tools</h2>
                <p className='text-slate-500 pt-4'>Choose from our curated collection of premium digital products designed <br /> to boost your productivity and creativity.</p>

            </div>


    {/* name of each tab group should be unique */}
{ <div className="tabs tabs-box rounded-3xl justify-center bg-transparent">
  <input type="radio" name="my_tabs_1" className="tab bg-primary text-white rounded-3xl" aria-label="Products"
  onClick={()=>setActiveTab("cardHome")}
   defaultChecked />
  <input type="radio" name="my_tabs_1" className="tab rounded-3xl font-white" aria-label={`Cart (${carts.length})`}
  onClick={()=>setActiveTab("cart")}  />
  
</div>
}
{activeTab === "cardHome" && <CardHome products={products} carts={carts} setCarts={setCarts}  ></CardHome> }
{activeTab === "cart" && <Cart carts={carts} setCarts={setCarts}></Cart>}


<ToastContainer></ToastContainer>
<Started></Started>

<Pricing></Pricing>
<Ending></Ending>
<Footer></Footer>
     
          

        
    </div>
     
    </>
  )
}

export default App

