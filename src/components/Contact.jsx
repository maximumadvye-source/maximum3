import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="contact dark-section">
      <div className="container">
        <h2>تواصل معنا</h2>
        <div className="contact-grid">
          <div className="contact-info">
            <p><img src="/images/location.svg" alt="مكان" className="icon"/> البرج التجاري، الطابق 12، المدينة</p>
            <p><img src="/images/email.svg" alt="بريد" className="icon"/> info@noor3d.example</p>
            <p><img src="/images/phone.svg" alt="هاتف" className="icon"/> +123 456 7890</p>
            <p className="muted">تابعنا على الشبكات الاجتماعية لمشاهدة أحدث الحملات.</p>
          </div>
          <form className="contact-form" onSubmit={(e)=>{e.preventDefault(); alert('تم إرسال الرسالة (نموذج تجريبي)'); e.target.reset();}}>
            <input type="text" placeholder="الاسم" required />
            <input type="email" placeholder="البريد الإلكتروني" required />
            <textarea placeholder="رسالتك" rows="5" required></textarea>
            <button className="btn" type="submit">إرسال</button>
          </form>
        </div>
      </div>
    </section>
  )
}
