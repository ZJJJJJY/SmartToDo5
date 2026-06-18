# SmartTodo Front

这是一个简单的 SmartTodo 静态前端原型，页面风格参考苹果官网的简洁、留白和玻璃质感。

当前版本没有接入后端 API，只包含本地演示交互：

- 首页：`index.html`
- 登录页：`login.html`
- 注册页：`register.html`
- 工作台：`dashboard.html`
- 样式：`css/styles.css`
- 本地演示逻辑：`js/app.js`

后续联调时，可以在 `js` 目录中新增 `api.js`，把登录、注册和 Todo 操作替换为请求 `http://localhost:3000/api`。
