import React from 'react'
import { pageLinks,SocialLinks } from '../data'

const Footer = () => {
  return (
          <footer className="section footer">
            <ul className="footer-links">
              {
                pageLinks.map((links)=>{
                  const{id,href,text} = links
                  return(
                    <li>
                      <a key={id} href={href} className="footer-link">{text}</a>
                    </li>
                  )
                })
              }
            </ul>
           
            <ul className="footer-icons">
                {
                  SocialLinks.map((link)=>{
                    const {id,href,icon} = link
                    return(
                      <li>
                        <a key={id} href={href} target="_blank"        className="footer-icon"
                          ><i className={icon}></i></a>
                      </li>
                    )
                  })
                }
            </ul>
            <p className="copyright">
              copyright &copy; Explorer travel tours company
              <span id="date">{new Date().getFullYear()}</span> all rights reserved
            </p>
          </footer>
  )
}

export default Footer