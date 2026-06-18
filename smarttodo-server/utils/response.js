/**
 * Unified API response helpers.
 */
function success(res, data = null, message = "操作成功", code = 200) {
  return res.status(code).json({
    code,
    message,
    data,
  });
}

function error(res, code = 500, message = "服务器内部错误") {
  return res.status(code).json({
    code,
    message,
  });
}

module.exports = {
  success,
  error,
};
