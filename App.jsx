import React, { Suspense } from 'react'
import Lazyloading from './Lazyloading'
let Lazyloading=React.lazy(()=>import('./Lazyloading'))

const App = () => {
  return (
    <div>
      <p>this is the dhirajjadhav data</p>
      <Suspense fallback={<div>loading baby</div>}>
           <Lazyloading />
      </Suspense>
      
    </div>
  )
}

export default App