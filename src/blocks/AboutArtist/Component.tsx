import React from 'react'
import Image from 'next/image'

export const AboutArtistBlock: React.FC = () => {
  return (
    <section className="relative bg-black text-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="relative">
          <Image
            src="/images/artist-portrait.jpg"
            alt="Евгений Макеев"
            width={800}
            height={1000}
            className="object-cover w-full h-full shadow-2xl"
            priority
          />
          <div className="absolute bottom-6 left-6 bg-white/90 px-4 py-2 text-sm tracking-widest font-medium">
            Е В Г Е Н И Й&nbsp;&nbsp;М А К Е Е В
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-4xl text-white md:text-5xl uppercase mb-8">
            Художник — монументалист
          </h1>

          <p className="text-lg text-white font-light leading-relaxed mb-6">
            Мозаичные панно, фрески и живопись.
          </p>

          <p className="text-lg text-white font-light leading-relaxed mb-6">
            Дипломированный специалист монументальной живописи Академии им.&nbsp;И.&nbsp;Е.&nbsp;Репина.
          </p>

          <p className="text-lg text-white font-light leading-relaxed mb-6">
            Награждён благодарностью Российской Академией Художеств от имени
            З.&nbsp;К.&nbsp;Церетели.
          </p>

          <div className="mt-12 pt-6 text-white border-t border-gray-300 text-sm tracking-wide uppercase">
            © Евгений Макеев — Все права защищены
          </div>
        </div>
      </div>
    </section>
  )
}