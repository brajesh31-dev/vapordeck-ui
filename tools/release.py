"""Build checked source, browser, and npm-format archives from the current commit."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tarfile
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
OUT = Path(sys.argv[1]).resolve()
OUT.mkdir(parents=True, exist_ok=True)
pkg = json.loads((ROOT / "package.json").read_text())
assert pkg["private"] is True and pkg["name"] == "vapordeck-ui"
version = pkg["version"]
name = f"vapordeck-ui-{version}"

def command(*args, cwd=ROOT):
    subprocess.run(args, cwd=cwd, check=True)

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

command("npm", "pack", "--ignore-scripts", "--pack-destination", str(OUT))
unscoped = OUT / f"{name}.tgz"
with tempfile.TemporaryDirectory(prefix="vapordeck-package-") as temp:
    root = Path(temp)
    with tarfile.open(unscoped) as archive:
        archive.extractall(root, filter="data")
    path = root / "package" / "package.json"
    scoped = json.loads(path.read_text())
    scoped.pop("private", None)
    scoped.pop("scripts", None)
    scoped["name"] = "@brajesh31-dev/vapordeck-ui"
    scoped["publishConfig"] = {"registry": "https://npm.pkg.github.com/"}
    path.write_text(json.dumps(scoped, indent=2) + "\n")
    command("npm", "pack", "--offline", "--ignore-scripts", "--pack-destination", str(OUT), cwd=path.parent)

command("git", "archive", "--format=zip", f"--prefix={name}/", f"--output={OUT / (name + '-source.zip')}", "HEAD")
entries = (
    "index.html", "vapordeck-ui.js", "core.js", "README.md", "LICENSE", "NOTICE.md", "CHANGELOG.md",
    "registry.json", "llms.txt", "gallery", "cd-dial", "eq", "slider", "toggle", "button", "tabs",
    "agent-status", "art", "audio", "fonts", "docs", "making-of",
)
with zipfile.ZipFile(OUT / f"{name}-browser.zip", "w", zipfile.ZIP_DEFLATED) as archive:
    for name_or_dir in entries:
        src = ROOT / name_or_dir
        assert src.exists(), src
        for path in sorted(src.rglob("*") if src.is_dir() else [src]):
            if path.is_file():
                entry = zipfile.ZipInfo(path.relative_to(ROOT).as_posix(), (2020, 1, 1, 0, 0, 0))
                entry.compress_type = zipfile.ZIP_DEFLATED
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, path.read_bytes())

assets = sorted(p for p in OUT.iterdir() if p.is_file())
sums = OUT / "SHA256SUMS"
sums.write_text("".join(f"{digest(p)}  {p.name}\n" for p in assets))
bundle = OUT / f"VaporDeck-UI-v{version}-release-assets.zip"
with zipfile.ZipFile(bundle, "w", zipfile.ZIP_DEFLATED) as archive:
    for path in (*assets, sums):
        archive.write(path, path.name)
with sums.open("a") as file:
    file.write(f"{digest(bundle)}  {bundle.name}\n")
