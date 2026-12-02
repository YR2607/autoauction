// Universal instrumentation entrypoint. Node-specific process APIs live in
// instrumentation.node.ts and are loaded only for the Node.js runtime.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { registerNodeInstrumentation } = await import("./instrumentation.node");
  await registerNodeInstrumentation();
}
