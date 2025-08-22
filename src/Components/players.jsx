import React from "react";
import reactLogo from '../assets/react.svg'
import MessiImage from '../assets/MessiImage.jpg'
import CRonaldo from '../assets/CRonaldo.jpg'
import Mbappe from '../assets/Mbappe.jpg'
import Haaland from '../assets/haaland.jpg'

const players = [
    {
        name: 'Lionel Messi',
        team: 'Inter Miami',
        nationality: 'Argentina',
        jerseyNumbr: 10,
        age: 36,
        image: MessiImage,
    },

    
       {
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portugal",
    jerseyNumber: 7,
    age: 39,
    image: CRonaldo,
  },
  
  {
    name: "Kylian Mbappé",
    team: "Paris Saint-Germain",
    nationality: "France",
    jerseyNumber: 7,
    age: 25,
    image: Mbappe,
  },
  {
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norway",
    jerseyNumber: 9,
    age: 24,
    image: Haaland,
  },  
    
]

export default players;