import logger from 'jet-logger';
import dotenv from "dotenv"
import server from './server';
import path from 'node:path';
import { ENV } from './configuration/env';
import { initializeSockets } from './socket/initSocket';


let PORT = process.env.PORT || 8080
const SERVER_START_MSG = 'Express server started on port: ' + PORT;


// Start the server
server.listen(PORT, () => {
  logger.info(`Server started on port ${PORT}`);
});



server.on('error', (err) => {
  console.log('Server error:', err);
  process.exit(1); 
});