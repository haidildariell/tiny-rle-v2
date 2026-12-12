a=require("fs");a.readdirSync(p="/input/").map(n=>a.writeFileSync(`/output/${n.slice(0,-2)}out`,
(a.readFileSync(p+n)+"").replace(/\d+|(.)\1*/g,(m,c)=>m.length+c||"").trim()))
