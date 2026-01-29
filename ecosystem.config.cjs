module.exports = {
  apps: [
    {
      name: "sunav",
      port: "10018",
      exec_mode: "cluster",
      instances: "max",
      script: "./.output/server/index.mjs",
    },
  ],
};
