import React from 'react'
import Navbar from './component/UI/Navbar'
import Section from './component/section'
import Section2 from './component/section2'
import Header from './component/Header'
import Popular from './component/Popular'
import Featured from './component/Featured'
import Foodsearch from './component/Foodsearch'
import Application from './component/application'
import Details from './component/Details'
import Proceed from './component/Proceed'
import Footer from './component/footer'


export default function App() {
  return (
    <div>
     <Navbar/>
     <Header/>
     <Section/>
     <Section2/>
     <Popular/>
     <Featured/>
     <Foodsearch/>
     <Application/>
     <Details/>
     <Proceed/>
     <Footer/>
    </div>
  )
}
