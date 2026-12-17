module.exports = {
  apps: [
    {
      name: 'backend-api',
      script: './server.js',
      autorestart: true,
      restart_delay: 3000, // wait 3s before restarting after a crash
      max_restarts: 15,    // optional: raise or remove if you want persistent retries
      min_uptime: '5s',    // must stay up 5s to count as a healthy start
      exp_backoff_restart_delay: 100, // gradually backs off on repeated crashes
      out_file: './logs/out.log',
      error_file: './logs/error.log',
      merge_logs: true,
      time: true,
    },
  ],
};