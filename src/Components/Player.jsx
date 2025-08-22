import React from 'react'

const Player = ({name, team, nationality, jerseyNumber, age, image}) => {
  return (
   <div className="card" style={{ width: "18rem", margin: "1rem", boxShadow: "0px 4px 10px rgba(0,0,0,0.2)" }}>
  <img src={image} className="card-img-top" alt={name} style={{height: "250px", objectFit: "cover"}}/>
  <div className="card-body">
    <h5 className="card-title">{name}</h5>
    <p className="card-text"><strong>Team: </strong>{team}</p>
    <p className="card-text"><strong>Nationality: </strong>{nationality}</p>
    <p className="card-text"><strong>Jersey Number: </strong> {jerseyNumber}</p>
    <p className="card-text"><strong>Age: </strong>{age}</p>

    {/* <a  href="#" className="btn btn-primary">Go somewhere</a> */}
  </div>
</div>
  )
}


//Default Props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: "N/A",
  image: "https://via.placeholder.com/250x250.png?text=No+Image",
};

export default Player