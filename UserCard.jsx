import React from 'react'
import rajpic from '../assets/rajpic.jpg'
import "./UserCard.css"

const UserCard = () => {
  return (

    <div className='user-container'>
        <img id='user-img' src={rajpic} alt='raj'></img>
        <p id='user-name'>Raj Gupta</p>
        <p id='user-about'>B.tech(Computer Science)</p>

    </div>
  )
}
export default UserCard;