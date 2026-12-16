// Avisa a IndexNow (Bing, Yandex, Seznam, Naver…) de las URLs del sitio.
// Uso, después de que el deploy esté en vivo:
//   node scripts/indexnow.mjs              → todas las URLs del sitemap
//   node scripts/indexnow.mjs /blog/slug   → solo las rutas indicadas
// La clave es pública por diseño: debe estar servida en https://dinogrowth.com/<KEY>.txt

const HOST = "dinogrowth.com"
const KEY = "039acc53d3d641f4affd00b7b319fd70"
const SITE = `https://${HOST}`

const paths = process.argv.slice(2)
let urlList

if (paths.length) {
  urlList = paths.map((p) => (p.startsWith("http") ? p : SITE + p))
} else {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text()
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
})

console.log(`IndexNow: ${res.status} ${res.statusText} — ${urlList.length} URLs`)
if (!res.ok) console.log(await res.text())
