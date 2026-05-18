// 测试配置 - Test Configuration
// 注意：这是示例配置，请替换为你的实际 Logto 应用配置
// Note: This is a test configuration, replace with your actual Logto app settings

export const logtoConfig = {
  endpoint: 'https://your-logto-instance.com/', // 替换为你的 Logto 端点 / Your Logto endpoint
  appId: 'test_app_id_replace_me', // 替换为你的应用 ID / Your app ID
  appSecret: 'test_app_secret_replace_me', // 替换为你的应用密钥 / Your app secret
  baseUrl: 'http://localhost:3000', // 开发环境 / Development environment
  cookieSecret: 'test_cookie_secret_at_least_32_chars_long', // 至少 32 个字符 / At least 32 characters
  cookieSecure: process.env.NODE_ENV === 'production',
};
