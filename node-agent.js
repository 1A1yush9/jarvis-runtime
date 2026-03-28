const WebSocket = require("ws");
const os = require("os");
const { exec } = require("child_process");

const ws = new WebSocket("ws://localhost:3000");

const NODE_ID = os.hostname();

function metrics(){
  return {
    cpu: os.loadavg()[0],
    memory: ((os.totalmem()-os.freemem())/os.totalmem()*100).toFixed(2),
    uptime: (os.uptime()/60).toFixed(1)
  };
}

ws.on("open", () => {

  ws.send(JSON.stringify({
    type:"register",
    id:NODE_ID
  }));

  setInterval(()=>{
    ws.send(JSON.stringify({
      type:"metrics",
      id:NODE_ID,
      metrics:metrics()
    }));
  },2000);

});

ws.on("message",(msg)=>{
  const data = JSON.parse(msg);

  if(data.type==="command"){
    exec(data.command,(e,out,err)=>{
      console.log(out||err);
    });
  }
});