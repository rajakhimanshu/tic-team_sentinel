let IS_PROD = false;
const server = IS_PROD ? 
    "https://xezovatelivebackend.onrender.com"
   : "http://localhost:3000" 


export default server;