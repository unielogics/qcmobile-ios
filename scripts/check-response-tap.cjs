// Exercise the installed notification hook on cold launch and warm taps.
// Synthetic callbacks only. No native service or browser is launched.
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const code = ts.transpileModule(fs.readFileSync(path.join(__dirname, "../src/lib/notifications.ts"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const target = "https://app.qualifiedcommercial.com/messages?view=response";
const alert = {notification:{request:{content:{data:{
  kind:"lead_response", deep_link:"https://invalid.example", loan_id:"ignored", thread_id:"ignored",
}}}}};
async function test(role, allowed) {
  const links = [], internal = [];
  let tap;
  const mocks = {
    react: { useRef: current => ({current}), useEffect: run => run() },
    "react-native": { Linking: { openURL: async url => links.push(url) } },
    "expo-notifications": {
      setNotificationHandler: () => {},
      getLastNotificationResponseAsync: async () => alert,
      addNotificationResponseReceivedListener: fn => { tap = fn; },
    },
    "expo-router": {useRouter:()=>({push: route => internal.push(route)})},
    "@/hooks/useApi": {useCurrentUser:()=>({data:role ? {role}:undefined})},
    "@/lib/enums.generated": {Role:{BROKER:"broker",LOAN_EXEC:"loan_exec",SUPER_ADMIN:"super_admin"}},
  };
  const exported = {};
  vm.runInNewContext(code, {exports:exported,require:key=>mocks[key] || {}});
  exported.usePushTapHandler();
  await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(links, allowed ? [target] : []);
  tap(alert);
  assert.deepEqual(links, allowed ? [target,target] : []);
  assert.equal(internal.length,0);
  tap({notification:{request:{content:{data:{kind:"loan_chat_message",loan_id:"fixture"}}}}});
  assert.equal(internal.length,1);
}
Promise.all(["super_admin","loan_exec","client","field_rep","broker","dealer",undefined]
  .map((role,i)=>test(role,i<2))).then(()=>console.log("7 role, launch and warm tap cases passed."));
