import React from 'react'
import Header1 from "../../Components/Header/Header1"
import Header2 from "../../Components/Header/Header2"
import Hero from '../../Components/Hero/Hero'
import Artical from '../../Components/Artical/Artical'
import Gallery from '../../Components/Gallery/Gallery'
import Features from '../../Components/Features/Features'
import Avatar from '../../Components/Avatar/Acater'
import Team from '../../Components/Team/Team'
import Services from '../../Components/Services/Services'
import Skills from '../../Components/Skills/Skills'
import Work from '../../Components/Work/Work'
import Stats from '../../Components/Stats/Stats'
import Discount from '../../Components/Discount/Discount'
export default function Home() {
  return (
    <div>
      <Header1/>
      <Header2/>
      <Hero/>
      <Artical/>
      <Gallery/>
      <Features/>
      <Avatar/>
      <Team/>
      <Services/>
      <Skills/>
      <Work/>
      <Stats/>
      <Discount/>
    </div>
  )
}
