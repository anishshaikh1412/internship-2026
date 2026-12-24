// Day 4 workbook — async API explorer with robust status, error and stale-request handling.
export async function fetchJSON(url,{signal}={}){const response=await fetch(url,{signal});if(!response.ok)throw new Error(`HTTP ${response.status}: ${response.statusText}`);return response.json();}
export async function searchUsers(query,{signal}={}){if(!query.trim())return [];const data=await fetchJSON("https://dummyjson.com/users/search?q="+encodeURIComponent(query),{signal});return (data.users??[]).slice(0,10);}
export function createLatestSearch(){let controller;return async query=>{controller?.abort();controller=new AbortController();try{return await searchUsers(query,{signal:controller.signal});}catch(error){if(error.name==="AbortError")return null;throw error;}};}
export async function loadPosts(){try{return await fetchJSON("https://jsonplaceholder.typicode.com/posts?_limit=10");}catch(error){console.error("Could not load posts:",error);return [];}}
