import React from 'react'

export default function FAQ(){
  return (
    <section id="faq" className="faq">
      <div className="container">
        <h2>أسئلة متكررة</h2>
        <div className="qa">
          <button className="q">ما هي تقنية الإعلان الثلاثي الأبعاد؟</button>
          <div className="a">تقنية عرض متطوّرة تخلق إحساسًا بالعمق بدون الحاجة لنظارات، مصممة لزيادة الانتباه والتذكّر.</div>
        </div>
        <div className="qa">
          <button className="q">كيف نصنع المحتوى المناسب للشاشة؟</button>
          <div className="a">فريق الإنتاج يقوم بتصميم وإنتاج محتوى مخصّص ومتحرّك بما يتناسب مع مواصفات الشاشة والمنحنيات.</div>
        </div>
      </div>
    </section>
  )
}
