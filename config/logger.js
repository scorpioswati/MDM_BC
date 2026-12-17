const path = require("path");
const pino = require("pino");

const logsDir = path.join(__dirname, "..", "logs");

const transport = pino.transport({
  targets: [
    {
      target: "pino/file",
      level: process.env.LOG_LEVEL || "info",
      options: {
        destination: path.join(logsDir, "out.log"),
        mkdir: true,
      },
    },
    {
      target: "pino/file",
      level: "error",
      options: {
        destination: path.join(logsDir, "error.log"),
        mkdir: true,
      },
    },
  ],
});

const logger = pino(
  {
    level: process.env.LOG_LEVEL || "info",
  },
  transport
);

module.exports = logger;