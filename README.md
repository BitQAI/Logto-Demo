# Logto 简易测试登录界面 / Logto Simple Login Test

这是一个基于 Next.js App Router 的最小示例，演示如何使用 `@logto/next` 实现 Logto 登录/登出。  
This is a minimal example using Next.js App Router to demonstrate Logto login/sign-out.

## 目录结构 / Structure

- `app/logto.ts`：Logto 客户端配置，填写 Logto 生成应用后得到的配置信息 / Logto client configuration with your app settings
- `app/page.tsx`：主页，显示登录/登出按钮 / Home page with login/sign-out buttons
- `app/sign-in.tsx`：客户端登录按钮组件 / Client-side sign-in button component
- `app/sign-out.tsx`：客户端登出按钮组件 / Client-side sign-out button component
- `app/callback/route.ts`：Logto 登录回调路由 / Logto callback route

## 安装依赖 / Install dependencies

```bash
npm install
```

## 运行开发服务器 / Run the dev server

```bash
npm run dev
```

## 配置 Logto / Configure Logto

在 Logto 控制台中，确保配置以下重定向地址：  
In the Logto console, make sure the following redirect URIs are configured:

- 登录回调 Redirect URI: `http://localhost:3000/callback`
- 注销后重定向 URI Post sign-out redirect URI: `http://localhost:3000/`

## 访问方式 / Access

打开浏览器访问：  
Open the browser and visit:

```text
http://localhost:3000
```

点击 `登录 / Sign In` 会跳转到 Logto 登录页，完成认证后会返回首页并显示 `登出 / Sign Out`。  
Click `登录 / Sign In` to go to the Logto login page; after authentication you will return to the home page and see `登出 / Sign Out`。

![截屏2026-05-18 09.46.10.png](https://img11.360buyimg.com/ddimg/jfs/t1/434798/31/11298/18062/6a0a70ccF23ef3cb1/00155a017d142398.jpg)

![截屏2026-05-18 09.46.49.png](https://img13.360buyimg.com/ddimg/jfs/t1/434740/15/13987/13506/6a0a70e4F2e69cc93/00154fa438b8180e.jpg)

![截屏2026-05-18 09.47.26.png](https://img14.360buyimg.com/ddimg/jfs/t1/433707/8/16527/20589/6a0a70e3F1be9a61f/00155a017ea21558.jpg)