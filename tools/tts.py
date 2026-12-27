"""把 tools/jobs.json 里的句子合成为 public/audio/<xx>/<id>.mp3，可断点续跑。
用法：python tools/tts.py [并发数]"""
import asyncio, json, os, subprocess, sys, time
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "audio"
TIMES = ROOT / "tools" / "timings.json"
jobs = json.loads((ROOT / "tools" / "jobs.json").read_text("utf8"))
times = json.loads(TIMES.read_text("utf8")) if TIMES.exists() else {}
sem = asyncio.Semaphore(int(sys.argv[1]) if len(sys.argv) > 1 else 14)
done = 0; failed = []

def encode(raw, dst, f):
    # 共振峰微调 + 去掉尾部静音 + 统一响度
    flt = f"asetrate={int(24000*f)},aresample=24000," if abs(f - 1) > .001 else ""
    flt += "areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.12,areverse,loudnorm=I=-18:TP=-2:LRA=11,aresample=24000"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "pipe:0", "-af", flt, "-ac", "1", "-c:a", "libmp3lame", "-q:a", "5", str(dst)],
                   input=raw, check=True, creationflags=0x08000000 if os.name == "nt" else 0)

async def one(j):
    global done
    dst = OUT / j["id"][:2] / (j["id"] + ".mp3")
    if dst.exists() and dst.stat().st_size > 500 and j["id"] in times: return
    async with sem:
        for attempt in range(6):
            try:
                c = edge_tts.Communicate(j["text"], j["voice"], rate=f"{j['rate']:+d}%", pitch=f"{j['pitch']:+d}Hz", boundary="WordBoundary")
                raw = b""; marks = []
                async for ch in c.stream():
                    if ch["type"] == "audio": raw += ch["data"]
                    elif ch["type"] == "WordBoundary": marks.append([round(ch["offset"] / 1e4 / j["f"]), ch["text"]])
                dst.parent.mkdir(parents=True, exist_ok=True)
                tmp = dst.with_suffix(".tmp.mp3")
                await asyncio.to_thread(encode, raw, tmp, j["f"])
                tmp.replace(dst)
                times[j["id"]] = marks
                done += 1
                if done % 200 == 0:
                    print(done, flush=True); TIMES.write_text(json.dumps(times, ensure_ascii=False), "utf8")
                return
            except Exception as e:
                err = e; await asyncio.sleep(1.5 * (attempt + 1))
        failed.append((j["text"], repr(err)))

async def main():
    t = time.time()
    await asyncio.gather(*(one(j) for j in jobs))
    keep = {j["id"] for j in jobs}
    data = {k: v for k, v in times.items() if k in keep}
    TIMES.write_text(json.dumps(data, ensure_ascii=False), "utf8")
    # 游戏里只需要 [起始毫秒, 字符位置, ...]，用于逐词高亮
    texts = {j["id"]: j["text"] for j in jobs}; slim = {}
    for k, v in data.items():
        if len(v) < 2: continue
        cur = 0; flat = []
        for ms, w in v:
            at = texts[k].lower().find(w.lower().split(" ")[0], cur)
            if at >= 0: flat += [ms, at]; cur = at + 1
        slim[k] = flat
    (OUT / "timings.json").write_text(json.dumps(slim, separators=(",", ":")), "utf8")
    print("完成", done, "失败", len(failed), failed[:5], f"{time.time()-t:.0f}s")

asyncio.run(main())
