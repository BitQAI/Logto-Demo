import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Logto 登录测试',
  description: '使用 Logto 进行身份验证的简易测试界面',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
