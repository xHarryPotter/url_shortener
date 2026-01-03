import express from "express";
import { randomAlias, toUrl } from "./helper";
import { BASE_URL, db, initDb, PORT } from "./database";

const app = express();
app.use(express.json());

app.post("/shorten", async (req, res) => {
  const url = toUrl(req.body?.url);
  if (!url) return res.status(400).json({ error: "invalid url" });

  try {
    for (let i = 0; i < 3; i++) {
      const alias = randomAlias(6);

      const [rows]: any = await db.query("SELECT id FROM links WHERE alias = ? LIMIT 1", [alias]);
      if (rows.length) continue;

      const [result]: any = await db.query("INSERT INTO links (alias, url) VALUES (?, ?)", [alias, url]);

      return res.status(201).json({
        id: Number(result.insertId),
        alias,
        short: `${BASE_URL}/${alias}`,
        url
      });
    }

    res.status(500).json({ error: "could not create alias" });
  } catch {
    res.status(500).json({ error: "db error" });
  }
});

app.get("/:alias", async (req, res) => {
  const alias = String(req.params.alias);

  const [rows]: any = await db.query("SELECT url FROM links WHERE alias = ? LIMIT 1", [alias]);

  const row = rows[0];
  if (!row) return res.sendStatus(404);

  await db.query("UPDATE links SET clicks = clicks + 1 WHERE alias = ?", [alias]);
  res.redirect(302, String(row.url));
});

const main = async () => {
  await initDb();
  app.listen(PORT, () => console.log(`running on ${BASE_URL}`));
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});