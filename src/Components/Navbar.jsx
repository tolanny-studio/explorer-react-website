import React from 'react'
import logo from '../images/explorer-logo.svg'
import { pageLinks,SocialLinks } from '../data'

const Navbar = () => {
  return (
          <nav className="navbar">
            <div className="nav-center">
              <div className="nav-header">
                <a href="#home"><img src={logo} className="nav-logo" alt="explorer-logo" style={{width:'30%'}}/></a>
                <button type="button" className="nav-toggle" id="nav-toggle">
                  <i className="fas fa-bars"></i>
                </button>
              </div>
              
              <ul className="nav-links" id="nav-links">
                {
                  pageLinks.map((link) =>{
                    const {id,href,text} = link
                    return(
                          <li key={id}>
                            <a  href={href} className="nav-link"> {text}</a>
                          </li>
                    )
                  })
                }
              </ul>

              <ul className="nav-icons">
                {
                  SocialLinks.map((link)=>{
                    const {id,href,icon} = link
                    return(
                      <li>
                        <a key={id} href={href} target="_blank"        className="nav-icon"
                          ><i className={icon}></i></a>
                      </li>
                    )
                  })
                }
              </ul>
            </div>
          </nav>
  )
}

export default Navbar