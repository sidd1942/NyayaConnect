import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import {fileURLToPath} from 'node:url';
dotenv.config({path:fileURLToPath(new URL('.env',import.meta.url))});
export const dbName=process.env.DB_NAME || 'nyayaconnect_demo';
if (!/^[a-zA-Z0-9_]+$/.test(dbName)) throw new Error('Invalid DB_NAME');
export const dbOptions={host:process.env.DB_HOST||'127.0.0.1',port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER||'root',password:process.env.DB_PASSWORD||'',charset:'utf8mb4',...(process.env.DB_SSL==='1'?{ssl:{rejectUnauthorized:true,...(process.env.DB_SSL_CA?{ca:process.env.DB_SSL_CA.replace(/\\n/g,'\n')}:{})}}:{})};
export const db=mysql.createPool({...dbOptions,database:dbName,connectionLimit:10});
