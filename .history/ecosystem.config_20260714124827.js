@"
module.exports = {
  apps: [{
    name: 'projeto-agenda',
    script: 'server.js',
    instances: 1,
    exec_mode: 'fork',
    watch: false,
    env: {
      NODE_ENV: 'development',
      PORT: 3000
    }
  }]
};
"@ | Out-File -FilePath ecosystem.config.js -Encoding utf8 -Force
