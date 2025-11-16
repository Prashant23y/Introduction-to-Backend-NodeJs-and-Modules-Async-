const os = require("os");

function getSystemInfo() {
  const architecture = os.arch();
  const cpus = os.cpus();
  const cpuModel = cpus[0].model;
  const cpuSpeed = (cpus[0].speed / 1000).toFixed(2); // Convert MHz to GHz
  const totalMem = (os.totalmem() / 1024 ** 3).toFixed(2); // Convert bytes to GB
  const freeMem = (os.freemem() / 1024 ** 3).toFixed(2); // Convert bytes to GB
  const heapUsed = (process.memoryUsage().heapUsed / 1024 ** 2).toFixed(2); // Convert bytes to MB
  const heapTotal = (process.memoryUsage().heapTotal / 1024 ** 2).toFixed(2); // Convert bytes to MB
  const hostname = os.hostname();
  const osType = os.type();

  console.log("System Information:");
  console.log("-------------------------");
  console.log(`Architecture: ${architecture}`);
  console.log(`CPU Cores: ${cpus.length}`);
  console.log(`CPU Model: ${cpuModel}`);
  console.log(`CPU Speed: ${cpuSpeed} GHz`);
  console.log(`Total Memory: ${totalMem} GB`);
  console.log(`Free Memory: ${freeMem} GB`);
  console.log(`Heap Memory Used: ${heapUsed} MB`);
  console.log(`Heap Memory Total: ${heapTotal} MB`);
  console.log(`Hostname: ${hostname}`);
  console.log(`OS Type: ${osType}`);
}

module.exports = getSystemInfo;