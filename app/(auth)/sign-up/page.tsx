import React from 'react'
import AuthForm from '@/components/forms/AuthForm'

const SignUp = async () => {
  return (
    <section className = "flex-center size-full max-sm:px-6">
      <AuthForm type="sign-up"></AuthForm>
    </section>
  )
}

export default SignUp