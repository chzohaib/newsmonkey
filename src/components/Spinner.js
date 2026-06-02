import React from 'react'
import loading from './loading.gif';

// 1. Capitalize the class name: 'Spinner' instead of 'spinner'
const Spinner =()=> {
  
    return (
      <div className="text-center">
        {/* 2. Fix the typo: changed 'loadig' to 'loading' */}
        <img src={loading} alt='loading' />
      </div>
    )
  
}

export default Spinner