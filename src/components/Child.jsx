import React from 'react'

function Child({parenData,childData}) {
function childDatatransfer(){
    childData("child are present")
}
  return (
    <div>{parenData}
    
    <button onClick={childDatatransfer}>Send Child data</button>
    
    </div>
  )
}

export default Child