import React from 'react'

export default function Header(){
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo-wrap">
          <img src="/images/logo.svg" alt="شعار" className="logo-img"/>
          <div className="site-title">نور 3D</div>
        </div>
        <nav className="main-nav">
          <a href="#about">عنّا</a>
          <a href="#services">خدماتنا</a>
          <a href="#clients">عملاؤنا</a>
          <a href="#contact">تواصل</a>
        </nav>
        <button className="menu-toggle" aria-label="قائمة">☰</button>
      </div>
    </header>
  )
}
