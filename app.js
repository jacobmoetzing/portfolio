import express from "express";
import fs from "fs";
import path from "path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";
import ejs from "ejs";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === "production";

// Behind the hosting proxy, read the visitor's IP from X-Forwarded-For.
// Without this, all visitors would share one rate limit.
if (isProduction) {
  app.set("trust proxy", 1);
}

// Security middleware
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
        fontSrc: ["'self'", "data:"],
        connectSrc: ["'self'"],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { error: "Too many requests, please try again later" },
  standardHeaders: true,
  legacyHeaders: false,
});

const staticPath = path.join(__dirname, "/assets");
const distPath = path.join(__dirname, "/dist");
const indexPath = path.join(distPath, "index.html");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/assets/pages/ejs"));

// The built site. File names are hashed, so they can be cached forever.
app.use(express.static(distPath, {
  index: false,
  maxAge: "1y",
  immutable: true,
}));

// Unhashed files used by the 404 page
for (const dir of ["css", "fonts", "img"]) {
  app.use(`/${dir}`, express.static(path.join(staticPath, dir)));
}

// After the static files, so that loading a page does not use up the limit
app.use(limiter);

app.get("/", (req, res) => {
  if (!fs.existsSync(indexPath)) {
    return res
      .status(503)
      .type("text")
      .send('The site has not been built. Run "npm run build", or use "npm run dev" for development.');
  }
  res.setHeader("Cache-Control", "no-cache");
  res.sendFile(indexPath);
});

app.use(function (req, res, next) {
  res.status(404).render("error", { title: "404" });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});