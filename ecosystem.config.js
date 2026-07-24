module.exports = {
  env_production: {
    NODE_ENV: "production",
    PORT: 3002,
  },
  apps: [
    {
      name: "projeto-agenda",
      script: "server.js",
      instances: 1,
      exec_mode: "fork",
      watch: false,
      env: {
        NODE_ENV: "development",
        PORT: 3002,
      },
    },
  ],
};
