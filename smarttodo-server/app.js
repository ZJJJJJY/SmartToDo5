/**
 * SmartTodo server entry.
 */
require("dotenv").config({ quiet: true });
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");
const routes = require("./routes");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.json({
    code: 200,
    message: "SmartTodo API 正常运行",
  });
});

app.use("/api", routes);

app.use((req, res) => {
  res.status(404).json({
    code: 404,
    message: "接口不存在",
  });
});

app.use(errorHandler);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database connected (MySQL) ✓");
    await sequelize.sync();
    console.log("Tables synced ✓");

    app.listen(PORT, () => {
      console.log(`SmartTodo server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("项目启动失败：", error.message);
    process.exit(1);
  }
}

startServer();
