module.exports = {
  apps: [
    {
      name: "meu-app",
      script: "app.js", // ou 'index.js', 'server.js', etc.
      instances: 1,
      exec_mode: "fork",
      watch: false,
      env: {
        NODE_ENV: "development",
      },
      env_production: {
        NODE_ENV: "production",
      },
    },
  ],
};
