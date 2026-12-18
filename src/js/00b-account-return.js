/* item 102: coming back from Google sign-in. Supabase sends the reader back to the app with the session in the
   address (#access_token=…, or #error=… when sign-in was cancelled). It is read here, before anything else looks at
   the address, and taken out of it at once so it is never saved, shared or left in the history. 24yf-accounts.js uses it. */
let AUTHX=null;
try{const h=location.hash,q=location.search;
 if(/^#(access_token|error|error_code)=/.test(h)){AUTHX=Object.fromEntries(new URLSearchParams(h.slice(1)));history.replaceState(history.state,'',location.pathname+q)}
 else if(/[?&]error_description=/.test(q)){const u=new URLSearchParams(q);AUTHX={error:u.get('error')||'error',error_description:u.get('error_description')||''};history.replaceState(history.state,'',location.pathname)}}catch(e){}
