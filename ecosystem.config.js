module.exports = {
  apps: [
    {
      name: 'taskapp',
      script: 'server.js',
      instances: 1,            // in-memory data: keep one process (use 'max' + cluster once on MongoDB)
      exec_mode: 'fork',
      max_memory_restart: '300M',
      time: true,              // timestamp log lines
      env: { NODE_ENV: 'development', PORT: 3000 },
      env_production: { NODE_ENV: 'production', PORT: 3000 },
    },
  ],
};
