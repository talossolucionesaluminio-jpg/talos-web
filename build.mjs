import {readFileSync,writeFileSync} from "node:fs";
const source=readFileSync("legal.template.html","utf8");
const html=source.replace(/{{([A-Z]+)}}/g,(_,name)=>{
 const value=process.env[name];
 if(!value)throw Error("Falta "+name);
 return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
});
writeFileSync("dist/legal.html",html);
