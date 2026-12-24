import test from 'node:test';
import assert from 'node:assert/strict';
import {isPageRequest} from '../web.js';
const req=(path,method='GET',html=true)=>({path,method,accepts:()=>html});
test('deep links are SPA pages',()=>{for(const p of ['/','/categories/7','/login','/admin','/item/scheme/35','/finder'])assert.equal(isPageRequest(req(p)),true);});
test('API and asset requests never receive the SPA index',()=>{for(const p of ['/api','/api/health','/API/x','/assets/missing','/favicon.svg','/missing.js'])assert.equal(isPageRequest(req(p)),false);});
test('only GET requests accepting HTML get a page',()=>{assert.equal(isPageRequest(req('/login','POST')),false);assert.equal(isPageRequest(req('/login','GET',false)),false);});
