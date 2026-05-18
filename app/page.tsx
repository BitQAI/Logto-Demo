import { getLogtoContext, signIn, signOut } from '@logto/next/server-actions'
import SignIn from './sign-in'
import SignOut from './sign-out'
import { logtoConfig } from './logto'

export default async function Home() {
  const { isAuthenticated, claims } = await getLogtoContext(logtoConfig)

  return (
    <main>
      <h1>Logto 简易登录测试 / Logto Simple Login Test</h1>
      {isAuthenticated ? (
        <div>
          <p>已登录用户：{claims?.sub} / Logged in user: {claims?.sub}</p>
          <SignOut
            onSignOut={async () => {
              'use server'

              await signOut(logtoConfig)
            }}
          />
        </div>
      ) : (
        <div>
          <p>当前尚未登录。/ Not signed in yet.</p>
          <SignIn
            onSignIn={async () => {
              'use server'

              await signIn(logtoConfig)
            }}
          />
        </div>
      )}
    </main>
  )
}
