import React, { useState } from 'react'
import Child from './Child'

function Parent() {
    const [parenData,setParentData]=useState('bilal')
    const [childData,setChildtData]=useState('')
function handleChildData( ){
setChildtData(data)
}
  return (
    <div>parent

        <Child parenData={parenData} childData={handleChildData}/>
        {childData}
    </div>
  )
}

export default Parent