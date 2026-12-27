import React from 'react'

const transferhistory = () => {
  return (
    <div className='flex p-4 justify-center  flex-col '>
      <div className='flex justify-center text-xl font-bold '>Transfer History</div>
      <div className='flex mt-2 px-8'>
       <table className="w-full border-collapse">
  <thead>
    <tr>
      <th className="text-left p-3">Index</th>
      <th className="text-left p-3">Transfer Record</th>
      <th className="text-right p-3">Amount</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td className="p-3">1</td>
      <td className="p-3">Spotify Premium</td>
      <td className="p-3 text-right">$ 9999</td>
    </tr>
  </tbody>
</table> {/* we neeed a database and the props for ths now i just provide ths with basic structure there also icludes design of the table  */}
      </div>
    </div>
  )
}

export default transferhistory
