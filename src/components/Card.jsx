import React from 'react'

const Card = (props) => {
  return (
    <div>
      <a href={props.elem.url} target='_black'>
          <div className='aspect-[4/3] w-full overflow-hidden rounded-xl border-2 border-white hover:scale-110'>
            <img className='h-full w-full object-cover border-white' src={props.elem.download_url} alt="" />
          </div>
          <h3 className='mt-2'>{props.elem.author}</h3>
        </a>
    </div>
  )
}

export default Card
