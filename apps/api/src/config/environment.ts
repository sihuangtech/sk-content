type Environment = Record<string, unknown>;

const required = [
  'DATABASE_URL',
  'JWT_SECRET',
  'S3_BUCKET',
  'S3_ACCESS_KEY',
  'S3_SECRET_KEY',
  'PUBLIC_MEDIA_URL',
] as const;

export function validateEnvironment(values: Environment) {
  for (const key of required) {
    if (typeof values[key] !== 'string' || !String(values[key]).trim()) {
      throw new Error(`缺少必需环境变量：${key}`);
    }
  }
  if (String(values.JWT_SECRET).length < 32) {
    throw new Error('JWT_SECRET 至少需要 32 个字符');
  }
  const port = Number(values.API_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('API_PORT 必须是有效端口号');
  }
  return values;
}
