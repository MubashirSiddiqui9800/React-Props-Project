export const Card = (props) => {
  return (
    <div className="parent">
    <div className="top">
      <img
        src= {props.image}
        alt="profile"
      />
      <div className="btn">
        <button>{props.name}</button>
      </div>
      <h3>{props.name}</h3>
      <p className="role">{props.skill}</p>
      <p className="description">
        {props.para}
      </p>
    </div>

    <div className="icons">
      <img src={props.icons}/>
      <img src={props.icons}/>
      <img src={props.icons}/>
    </div>

    <div className="buttons">
      <button className="btn1">{props.buttons}</button>
      <button className="btn2">{props.buttons}</button>
    </div>
  </div>
  )
};

export default Card;

