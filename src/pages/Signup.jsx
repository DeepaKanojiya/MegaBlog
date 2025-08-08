import React from 'react'
import { Signup as SignupComponent } from '../component'
import { Container } from '../component'

function Signup() {
  return (
    <div className="py-8 min-h-screen flex items-center justify-center bg-gray-50">
      <Container>
        <div className="max-w-md w-full mx-auto bg-white p-6 rounded-lg shadow-md">
          <SignupComponent />
        </div>
      </Container>
    </div>
  )
}

export default Signup
