# Se for index.js
echo module.exports = {
  apps: [{
    name: 'projeto-agenda',
    script: 'index.js',
    instances: 1,
    exec_mode: 'fork',
    watch: false,
    env: {
      NODE_ENV: 'development',
      PORT: 3000
    }
  }]
}; > ecosystem.config.js