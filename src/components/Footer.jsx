import React from 'react'
import style from './Footer.module.css'


const Footer = () => {
  return (
    <footer className={style.footer}>
        <div className={style.footerContent}>
            <p>&copy; <span>All right reserved "Abu Huraira Dayan"</span></p>
        </div>
    </footer>
  )
}

export default Footer
