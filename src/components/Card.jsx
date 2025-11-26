import {Bookmark} from 'lucide-react'

const Card = (props) => {
  return (
    
      <div className="card">
        <div className="top">
          <img src={props.img} />
          <button className='save-btn'>Save <Bookmark size={14} /></button>
        </div>
        <div className="center">
          <h3>{props.company} <span>{props.days}</span></h3>
          <h2>{props.position}</h2>
          <div className='side'>
            <h4>{props.type1}</h4>
            <h4>{props.type2}</h4>
          </div>
        </div>
        <div className="bottom">
            <div>
              <h3>{props.pay}</h3>
              <p>{props.location}</p>
            </div>
            <button className='apply-btn'>Apply Now</button>
        </div>
      </div>
  )
}

export default Card
