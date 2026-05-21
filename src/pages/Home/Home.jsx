import React from 'react'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'
import heroImg from '../../assets/hero.png'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
    return (
    <div>
        <section id="center">
            <div className="hero">
                <img src={heroImg} className="base" width="170" height="179" alt="" />
                <img src={reactLogo} className="framework" alt="React logo" />
                <img src={viteLogo} className="vite" alt="Vite logo" />
            </div>
            <div>
                <h1><strong>Arsh's React Transformations</strong></h1>
                <p>
                    Here are the websites I've created using Claude + React
                </p>
            </div>
            <div>
                <button className="nav__link"><a href="https://arshie26.github.io/Portfolio1/P1-kelsi/index.html">Joie Lab: Old Website</a></button>
                    <button className="nav__link"><Link to='/joielab'>Joie Lab: New Website</Link></button>
            </div>
          <div>
            <button className="nav__link"><a href="https://stacycovitz.com/">Stacy Covitz: Old Website</a></button>
            <button className="nav__link"><Link to='/stacyreact1'>Stacy Covitz: React Version 1</Link></button>
            <button className="nav__link"><Link to='/stacyreact2'>Stacy Covitz: React Version 2</Link></button>
          </div>
          <div>
            <button className="nav__link"><a href="https://bilingualroadmap.com">Bilingual Roadmap: Old Website</a></button>
            <button className="nav__link"><Link to='/bilingualreact1'>Bilingual Roadmap: React Version 1</Link></button>
            <button className="nav__link"><Link to='/bilingualreact2'>Bilingual Roadmap: React Version 2</Link></button>
          </div>
      </section>
    </div>
    );
}

export default Home