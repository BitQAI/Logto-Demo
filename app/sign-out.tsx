'use client'

type Props = {
  onSignOut: () => Promise<void>
}

const SignOut = ({ onSignOut }: Props) => {
  return (
    <button type="button" onClick={() => onSignOut()}>
      登出 / Sign Out
    </button>
  )
}

export default SignOut
