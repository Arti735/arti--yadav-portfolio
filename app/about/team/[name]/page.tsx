import React from 'react'

const TeamDetailsPage = async ({ params }) => {
    const name =(await params).name;
  return (
    <div>
      {/* <h1 className='text-white'>Team Details</h1> */}
      <p className='text-white'>Name: {name}</p>
    </div>
  )
}

export default TeamDetailsPage
