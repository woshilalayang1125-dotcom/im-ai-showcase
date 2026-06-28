import express from "express";
import multer from "multer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dataDir = path.join(root, "data");
const uploadsDir = path.join(root, "uploads");
const runtimePath = path.join(dataDir, "runtime_artifacts.json");

fs.mkdirSync(uploadsDir, { recursive: true });

const app = express();
app.use(express.json({ limit: "20mb" }));
app.use("/uploads", express.static(uploadsDir));

function readJson(fileName) {
  const text = fs.readFileSync(path.join(dataDir, fileName), "utf8").replace(/^\uFEFF/, "");
  return JSON.parse(text);
}

function readRuntimeArtifacts() {
  if (!fs.existsSync(runtimePath)) return [];
  return JSON.parse(fs.readFileSync(runtimePath, "utf8"));
}

function writeRuntimeArtifacts(artifacts) {
  fs.writeFileSync(runtimePath, JSON.stringify(artifacts, null, 2), "utf8");
}

function contract() {
  return readJson("frontend_data_contract.json").sampleData;
}

function manifest() {
  return readJson("asset_manifest.json");
}

app.get("/api/sop", (_req, res) => res.json(contract().sopSteps));
app.get("/api/skills", (_req, res) => res.json(contract().skills));
app.get("/api/cases", (_req, res) => res.json(contract().caseProjects));
app.get("/api/cases/:id", (req, res) => {
  const item = contract().caseProjects.find((project) => project.id === req.params.id);
  if (!item) return res.status(404).json({ error: "case not found" });
  res.json(item);
});
app.get("/api/artifacts", (_req, res) => {
  res.json([...manifest().artifacts, ...readRuntimeArtifacts()]);
});
app.get("/api/manifest", (_req, res) => res.json(manifest()));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^\w.\-\u4e00-\u9fa5]+/g, "_");
    cb(null, `${Date.now()}_${safeName}`);
  }
});
const upload = multer({ storage });

app.post("/api/upload", upload.array("files"), (req, res) => {
  const existing = readRuntimeArtifacts();
  const body = req.body || {};
  const artifacts = req.files.map((file) => {
    const ext = path.extname(file.originalname).replace(".", "").toLowerCase() || "other";
    return {
      id: `uploaded-${Date.now()}-${file.filename}`,
      projectId: body.projectId || "uploaded",
      projectName: body.projectName || "Uploaded",
      groupId: "manual-upload",
      sopStepId: body.sopStepId || "manual-upload",
      title: body.title || path.basename(file.originalname, path.extname(file.originalname)),
      fileName: file.originalname,
      fileType: ext === "jpeg" ? "jpg" : ext,
      url: `/uploads/${file.filename}`,
      thumbnailUrl: ["png", "jpg", "jpeg"].includes(ext) ? `/uploads/${file.filename}` : null,
      version: body.version || "",
      description: body.description || "Manual public upload",
      isFinal: body.isFinal === "true" || body.isFinal === true,
      sourceLocalPath: "",
      sourceRelativePath: file.originalname,
      sizeBytes: file.size,
      lastModified: new Date().toISOString(),
      uploadStatus: "uploaded"
    };
  });
  writeRuntimeArtifacts([...existing, ...artifacts]);
  res.json({ uploaded: artifacts.length, artifacts });
});

app.post("/api/import-manifest", (req, res) => {
  const incoming = Array.isArray(req.body?.artifacts) ? req.body.artifacts : [];
  const normalized = incoming.map((artifact, index) => ({
    ...artifact,
    id: artifact.id || `manifest-${Date.now()}-${index}`,
    uploadStatus: artifact.uploadStatus || "indexed"
  }));
  const existing = readRuntimeArtifacts();
  writeRuntimeArtifacts([...existing, ...normalized]);
  res.json({ imported: normalized.length, artifacts: normalized });
});

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(root, "dist")));
  app.get("*", (_req, res) => res.sendFile(path.join(root, "dist", "index.html")));
} else {
  const { createServer } = await import("vite");
  const vite = await createServer({
    root,
    server: { middlewareMode: true, host: "0.0.0.0" },
    appType: "spa"
  });
  app.use(vite.middlewares);
}

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`CATL IM AI showcase running on http://0.0.0.0:${port}`);
});
