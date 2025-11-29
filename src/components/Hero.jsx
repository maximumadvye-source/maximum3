import React from 'react'

export default function Hero(){
  return (
    <section id="about" className="hero dark-hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>إعلانات ثلاثية الأبعاد بلا نظارات — تجربة بصرية لا تُنسى</h1>
          <p>نور 3D تقدم شاشة LED بانورامية ثلاثية الأبعاد بتقنية متقدمة لعرض محتوى بصري يقود الانتباه ويترك أثراً لدى المشاهدين. نقوم بالإنتاج الكلي للحملة من الاستوديو الداخلي إلى قياس الأداء والتقارير.</p>
          <a className="btn" href="#contact">اطلب عرضًا</a>
        </div>
        <div className="hero-media">
          <img src="/images/illustration.svg" alt="رسم توضيحي"/>
        </div>
      </div>
    </section>
  )
}
