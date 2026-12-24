import fs from 'node:fs';
import crypto from 'node:crypto';
import mysql from 'mysql2/promise';
import {dbName,dbOptions,db} from './config.js';
const env=new URL('.env',import.meta.url);
if(!fs.existsSync(env)) fs.writeFileSync(env,fs.readFileSync(new URL('.env.example',import.meta.url),'utf8')+'\nJWT_SECRET='+crypto.randomBytes(48).toString('hex')+'\n');
else if(!process.env.JWT_SECRET) fs.appendFileSync(env,'\nJWT_SECRET='+crypto.randomBytes(48).toString('hex')+'\n');
if(dbName!=='nyayaconnect_demo') throw new Error('Setup only targets nyayaconnect_demo to protect existing databases.');
let connection;
try {
 connection=await mysql.createConnection({...dbOptions,multipleStatements:true});
 await connection.query('CREATE DATABASE IF NOT EXISTS `'+dbName+'` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
 await connection.query('USE `'+dbName+'`');
 await connection.query(fs.readFileSync(new URL('../database/schema.sql',import.meta.url),'utf8'));
 await connection.query(fs.readFileSync(new URL('../database/seed.sql',import.meta.url),'utf8'));
 console.log('Database ready:',dbName);
} finally {if(connection)await connection.end();await db.end();}
