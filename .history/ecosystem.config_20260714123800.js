@"
module.exports = {
  apps: [{
    name: 'projeto-agenda',
    script: 'index.js',
    instances: 1,
    exec_mode: 'fork',
    watch: false,
    env: {
      NODE_ENV: 'development',
      PORT: 3001
    }
  }]
};
"@ | Out-File -FilePath ecosystem.config.js -Encoding ut