const fs = require("fs");

function logReqRes(filename){
    return (req,res,next) => {
          res.setHeader("X-Powered-By", "Node.js");
  console.log(req.method, req.url);
fs.appendFile(
filename,
    `${Date.now()} ${req.method} ${req.url}\n`,
    (err,data) => {  next();}
  );


    }
}
module.exports = { logReqRes };