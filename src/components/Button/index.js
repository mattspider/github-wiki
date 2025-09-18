import React from 'react'
import {ButtonContainer} from './styles'

function Button({OnClick}) {
  return (
    <ButtonContainer onClick={OnClick}>
      Buscar
    </ButtonContainer>
  )
}


export default Button