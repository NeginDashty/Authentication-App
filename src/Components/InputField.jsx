import React from 'react'
import styled from 'styled-components'

const Wrapper=styled.div`
    margin-bottom: 1rem;
`
const Lable=styled.label`
     display: block;
  margin-bottom: 0.25rem;
  font-weight: bold;
`
const Input = styled.input`
  width: 100%;
  padding: 0.5rem;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const Error = styled.p`
  color: red;
  font-size: 0.8rem;
`;

function InputField({lable,type,value,onChange,error}) {

  return (
    <>
    <Wrapper>
        <Lable>{lable}</Lable>
        <Input type={type} value={value} onChange={onChange} />
        {error && <Error>{error}</Error>}
    </Wrapper>
    </>
  )
}

export default InputField;