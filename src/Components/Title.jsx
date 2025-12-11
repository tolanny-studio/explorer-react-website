import React from 'react'

const Title = ({mainText,subText}) => {
  return (
    <h2>{mainText}<span> {subText}</span></h2>
  )
}

export default Title