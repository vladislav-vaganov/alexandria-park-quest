import { useState } from 'react'
import { ChevronDown, Flower2 } from 'lucide-react'

export function Wreath({ total, count }: {total:number, count:number}) {
  const [expanded, setExpanded] = useState(false)
  const complete = total === count
  return <section className="wreath" aria-label="Венок Александрии">
    <svg viewBox="0 0 124 124" width="104" height="104" aria-hidden="true">
      <circle cx="62" cy="62" r="48" stroke="#bb9953" strokeWidth="1.5" fill="none"/>
      {Array.from({length: total}, (_,i) =>
        <g key={i} transform={'rotate(' + i*360/total +' 62 62)'}>
          <path d="M63 14Q67 5 78 8Q72 15 63 14" fill="#84a896"/>
          {i < count ? <image href="./rose.svg" x="51" y="3" width="22" height="22"/> :
            <circle cx="62" cy="14" r="5.5" stroke="#bfa673" strokeWidth="1.5" fill="#fff9ec"/>}
        </g>)}
      <text x="62" y="69" fill="#153f4d" textAnchor="middle" fontSize="21" fontFamily="var(--serif)" fontWeight="600">{count}/{total}</text>
    </svg>
    <div>
      <strong>{complete ? 'Венок Александрии собран!' : 'Венок белых роз'}</strong>
      <p>{complete ? 'Все места найдены. Осталось вернуться к началу прогулки.' : 'За каждое найденное место в венке расцветает роза.'}</p>
      <button onClick={()=>setExpanded(!expanded)} aria-expanded={expanded}><Flower2 size={15}/>Почему розы?<ChevronDown size={14}/></button>
      {expanded && <p>В детстве будущую императрицу Александру Фёдоровну близкие называли Белой розой. Когда поэт Василий Жуковский придумал герб Александрии, на синем щите появился венок из белых роз. <a href="https://en.peterhofmuseum.ru/assets/files/putevoditel_kottedzh_demonstraciya.pdf#page=7" target="_blank" rel="noreferrer">Путеводитель музея</a></p>}
    </div>
  </section>
}
