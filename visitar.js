// Visita la página pública de la tienda para que Render no la duerma.
// No usa claves ni datos privados: solo pide la página, como un visitante.
const URL_TIENDA = "https://tienda-damaris.onrender.com/";

(async () => {
  const t0 = Date.now();
  const r = await fetch(URL_TIENDA, { headers: { "User-Agent": "mantener-activa/1.0" }, redirect: "follow" });
  await r.text();
  console.log(`${new Date().toISOString()} · ${r.status} · ${Date.now() - t0} ms`);
  if (!r.ok) process.exitCode = 1;
})().catch(e => { console.error("Error:", e.message); process.exitCode = 1; });
