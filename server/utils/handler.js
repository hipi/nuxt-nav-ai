export const defineWrappedResponseHandler = (handler) =>
  defineEventHandler(async (event) => {
    try {
      // 先执行真正的业务逻辑
      const data = await handler(event);
      // 如果已经按统一格式返回就不二次包装
      if (data && typeof data === "object" && "status" in data) {
        return data;
      }
      return {
        status: 200,
        message: "ok",
        data,
      };
    } catch (err) {
      // 统一错误格式
      const status = err.statusCode || 500;
      return {
        status,
        message: err.message || "Server Error",
      };
    }
  });
