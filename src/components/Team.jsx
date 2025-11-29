import React from 'react'

export default function Team(){
  return (
    <section id="team" className="team">
      <div className="container">
        <h2>فريق العمل</h2>
        <div className="grid team-grid">
          <div className="member">
            <img src="/images/avatar1.svg" alt="أحمد علي"/>
            <h4>أحمد علي</h4>
            <p>مخرج فني</p>
          </div>
          <div className="member">
            <img src="/images/avatar2.svg" alt="سارة محمد"/>
            <h4>سارة محمد</h4>
            <p>مدير إنتاج</p>
          </div>
          <div className="member">
            <img src="/images/avatar3.svg" alt="خالد حسن"/>
            <h4>خالد حسن</h4>
            <p>مهندس برمجيات</p>
          </div>
        </div>
      </div>
    </section>
  )
}
