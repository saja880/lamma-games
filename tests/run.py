import concurrent.futures, functools, http.server, json, os, re, shutil, subprocess, sys, tempfile, threading, urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TIMEOUT = 120
PARTS = 4
sys.stdout.reconfigure(encoding="utf-8")

def static_checks():
    read = lambda name: (ROOT / name).read_text(encoding="utf-8")
    html, code = read("index.html"), read("app.js") + read("content.js")
    csp = re.search(r'Content-Security-Policy" content="([^"]+)"', html)
    policy = {p.split()[0]: p.split()[1:] for p in csp[1].split(";") if p.strip()} if csp else {}
    scripts = re.findall(r"<script\b([^>]*)>(.*?)</script>", html, re.S)
    everything = html + code + read("style.css")
    urls = set(re.findall(r"https?://([^/\"'\s);]+)", re.sub(r'<meta property="og:[^>]*>', "", everything)))
    secret = r"AKIA[0-9A-Z]{16}|gh[pousr]_\w{30,}|github_pat_\w+|sk-[\w-]{20,}|AIza[\w-]{35}|-----BEGIN|[\w.+-]+@[\w-]+\.\w{2,}"
    return [
        ("الأمان: سياسة CSP موجودة وتمنع كل شي افتراضيًا", policy.get("default-src") == ["'none'"]),
        ("الأمان: السكربتات من الموقع نفسه بس", policy.get("script-src") == ["'self'"]),
        ("الأمان: الاتصالات والنماذج مقفلة", policy.get("connect-src") == policy.get("form-action") == ["'none'"]),
        ("الأمان: ما فيه سكربت داخل HTML ولا من موقع ثاني",
         bool(scripts) and all(not body.strip() and re.search(r'src="[\w.]+"', attrs) for attrs, body in scripts)),
        ("الأمان: ما فيه أوامر خطيرة مثل eval",
         not re.search(r"\beval\(|new Function|document\.write|\bon(click|error|load)=[\"']", html + code)),
        ("الأمان: ما فيه روابط لغير خطوط Google و SVG",
         urls <= {"fonts.googleapis.com", "fonts.gstatic.com", "www.w3.org"}),
        ("الأمان: ما فيه مفاتيح سرية ولا إيميلات", not re.search(secret, everything)),
    ]

def find_browser():
    if os.environ.get("BROWSER_PATH"):
        return os.environ["BROWSER_PATH"]
    for name in ("google-chrome", "chromium", "chromium-browser", "microsoft-edge", "chrome", "msedge"):
        if shutil.which(name):
            return shutil.which(name)
    places = [Path(os.environ.get(v, "")) / p for v in ("ProgramFiles", "ProgramFiles(x86)", "LocalAppData")
              for p in ("Google/Chrome/Application/chrome.exe", "Microsoft/Edge/Application/msedge.exe")]
    places.append(Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"))
    return next((str(p) for p in places if p.is_file()), None)

def browser_checks(browser, only, parts, part):
    done, report = threading.Event(), []

    class Handler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def do_POST(self):
            size = int(self.headers.get("Content-Length", 0))
            if self.path != "/__report" or size > 1_000_000:
                return self.send_error(404)
            report.extend(json.loads(self.rfile.read(size)))
            self.send_response(204)
            self.end_headers()
            done.set()

    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        process = subprocess.Popen(
            [browser, "--headless=new", "--disable-gpu", "--mute-audio", "--no-first-run", "--window-size=1000,900",
             f"--user-data-dir={profile}", f"http://127.0.0.1:{server.server_port}/tests/index.html?ci&part={part}&of={parts}&only={urllib.parse.quote(only)}"],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            finished = done.wait(TIMEOUT)
        finally:
            server.shutdown()
            server.server_close()
            process.terminate()
            try:
                process.wait(10)
            except subprocess.TimeoutExpired:
                process.kill()
    if not finished:
        return [(f"المتصفح {part + 1} ما رجّع نتيجة", False)]
    return [(r["name"] + (f": {r['err']}" if r["err"] else ""), not r["err"]) for r in report]

def main():
    only = " ".join(sys.argv[1:])
    parts = 1 if only else PARTS
    results = [r for r in static_checks() if only in r[0]]
    browser = find_browser()
    if browser:
        with concurrent.futures.ThreadPoolExecutor(parts) as pool:
            for part in pool.map(functools.partial(browser_checks, browser, only, parts), range(parts)):
                results += part
    else:
        results.append(("ما لقيت Chrome أو Edge. حدد مكانه في BROWSER_PATH", False))
    if not results:
        results.append((f"ما فيه اختبار اسمه: {only}", False))
    for name, passed in results:
        print("✓" if passed else "✗", name)
    failed = sum(not passed for _, passed in results)
    print(f"\nنجح {len(results) - failed} من {len(results)}")
    return 1 if failed else 0

if __name__ == "__main__":
    code = main()
    sys.stdout.flush()
    os._exit(code)
