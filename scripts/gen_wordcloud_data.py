#!/usr/bin/env python3
"""PaperHub: Generate word cloud keyword data from paper frontmatter tags.

Run:  python3 scripts/gen_wordcloud_data.py
Out:  docs/assets/word_data.json

Called automatically by scripts/hooks.py on every mkdocs build.
"""

import os, re, sys, json, hashlib, html
from collections import defaultdict
from datetime import datetime

DOCS_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs"
)
OUTPUT = os.path.join(DOCS_DIR, "assets", "word_data.json")
PAPER_OUTPUT = os.path.join(DOCS_DIR, "assets", "paper_data.json")
ABSTRACT_OUTPUT = os.path.join(DOCS_DIR, "assets", "abstract_data.json")


REPO_DIR = os.path.dirname(DOCS_DIR)
MKDOCS_YML = os.path.join(REPO_DIR, "mkdocs.yml")

# Set by `auto_keywords.py --refresh` to re-extract every automatic entry.
AUTO_KEYWORDS_REFRESH = False

_SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
if _SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, _SCRIPTS_DIR)
import auto_keywords

# Canonical track-dir aliases (merge similar dirs into one direction name)
TRACK_CANONICAL = {
    "crypto_fhe": "fhe",
    "llm": "llm_inference",
}


def compute_content_hash(total_papers, keywords, stats):
    payload = json.dumps(
        {"total_papers": total_papers, "keywords": keywords, "stats": stats},
        ensure_ascii=False,
        sort_keys=True,
        separators=(",", ":"),
    )
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()[:16]


def compute_paper_hash(papers):
    payload = json.dumps(
        papers,
        ensure_ascii=False,
        sort_keys=True,
        separators=(",", ":"),
    )
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()[:16]


def has_chinese(text):
    """Return True if text contains Chinese characters."""
    return any("\u4e00" <= ch <= "\u9fff" for ch in text)

# ── Chinese / mixed → English academic keyword map ────────────────────────
ZH_TO_EN = {
    "LLM推理":       "LLM Inference",
    "硬件安全":       "Hardware Security",
    "同态加密":       "Homomorphic Encryption",
    "DRAM安全":       "DRAM Security",
    "量子计算":       "Quantum Computing",
    "内存安全":       "Memory Security",
    "存内计算":       "Processing-in-Memory",
    "侧信道攻击":     "Side-Channel Attack",
    "侧信道":        "Side-Channel Attack",
    "容错量子计算":   "Fault-Tolerant QC",
    "调度":          "Scheduling",
    "能效":          "Energy Efficiency",
    "量子纠错":      "Quantum Error Correction",
    "光子计算":      "Photonic Computing",
    "激活量化":      "Activation Quantization",
    "近内存计算":    "Near-Memory Computing",
    "数据中心":      "Data Center",
    "推测执行":      "Speculative Execution",
    "量化":          "Quantization",
    "ML加速器":      "ML Accelerator",
    "编译器":        "Compiler",
    "全栈加速":      "Full-Stack Accel.",
    "处理器架构":    "Processor Architecture",
    "长上下文":      "Long Context",
    "异步执行":      "Async Execution",
    "隐私计算":      "Private Computing",
    "可编程防御":    "Programmable Defense",
    "推理型LLM":     "Reasoning LLM",
    "视觉语言模型":  "Vision-Language Model",
    "量子最优控制":  "Quantum Optimal Control",
    "长文本":        "Long Context",
    "分布式训练":    "Distributed Training",
    "模拟计算":      "Analog Computing",
    "片上网络":      "On-Chip Network",
    "拓扑优化":      "Topology Optimization",
    "可靠性":        "Reliability",
    "子阵列":        "Subarray",
    "编译优化":      "Compiler Optimization",
    "进程隔离":      "Process Isolation",
    "协议硬件协同":  "HW-SW Co-design",
    "电源分析":      "Power Analysis",
    "远程攻击":      "Remote Attack",
    "读扰动":        "Read Disturb",
    "实验分析":      "Empirical Analysis",
    "In-Storage计算":"In-Storage Computing",
    "优先队列":      "Priority Queue",
    "量子化学":      "Quantum Chemistry",
    "量子编译":      "Quantum Compilation",
    "3D并行":        "3D Parallelism",
    "On-device AI":  "On-Device AI",
    "On-deviceAI":   "On-Device AI",
    "GPU调度":       "GPU Scheduling",
    "GPU加速":       "GPU Acceleration",
    "LLM服务":       "LLM Serving",
    "容量优化":      "Capacity Optimization",
    "数据格式":      "Data Format",
    "KVCache":       "KV Cache",
    "KV Cache":      "KV Cache",
    "Tensor Core":   "Tensor Core",
    "TensorCore":    "Tensor Core",
    "FHE加速器":     "FHE Accelerator",
    "Obliv":         "Oblivious Memory",
    "Oblivious Memory": "Oblivious Memory",
    "Fermion-to-Qubit": "Fermion-to-Qubit",
    "Clifford门":    "Clifford Gate",
    "T门优化":       "T-Gate Optimization",
    "QCCD":          "QCCD",
    "QOC":           "Quantum Opt. Control",
    "三维集成电路":    "3D IC",
    "标准单元合法化":  "Standard Cell Legalization",
    "网络流":          "Network Flow",
    "最小位移":        "Minimum Displacement",
}

# ── Tags to skip entirely ──────────────────────────────────────────────────
SKIP_SET = {
    # Conference year identifiers
    "HPCA2025","HPCA2026","ISCA2025","ISCA2026","MICRO2025","ASPLOS2025",
    "DAC2025","NeurIPS2025","ICML2025","ICLR2025","CVPR2025","ACL2025",
    "FAST2025","SC2025","EuroSys2025","PPoPP2025","ATC2025",
    # Institutions
    "UIUC","Tsinghua","GeorgiaTech","ETHZürich","ETH Zürich","CAS",
    "Microsoft","IBMResearch","IBM Research","AntGroup","Ant Group",
    "SamsungSDS","Samsung SDS","SKhynix","SK hynix","SJTU","Stanford",
    "Duke","KAIST","ANL","NTT","UBC","UPenn","Michigan","DGIST",
    "KULeuven","KU Leuven","首尔대학교","首尔大学","YonseiUniversity",
    "Yonsei University","DukeUniversity","Duke University","东京大学",
    "清华大学","北京大学","南京大学","上海交通大学","NCState","NC State",
    # Misc / not useful for word cloud
    "Best Paper","LLM服务","SoC","NVMe","BFV","TFHE",
    "Georgia Tech","GeorgiaTech","C-state","Intel DSA",
    "Speculative Store Bypass",
    # These are too institution-specific:
    "Tsinghua","CAS",
}


def conf_from_path(relpath):
    """Return 'CONF YEAR' string from a relative docs path."""
    parts = relpath.replace("\\", "/").split("/")
    if len(parts) >= 2:
        return f"{parts[0].upper()} {parts[1]}"
    return "Unknown"


def relpath_to_url(relpath):
    return relpath.replace("\\", "/").replace(".md", "/")


def extract_frontmatter_field(frontmatter, field):
    match = re.search(rf'^{field}:\s*["\']?(.*?)["\']?\s*$', frontmatter, re.MULTILINE)
    return match.group(1).strip() if match else ""


def extract_heading(content):
    match = re.search(r'^#\s+(.+)$', content, re.MULTILINE)
    return match.group(1).strip() if match else ""


def extract_paper_title(content, body, frontmatter, relpath):
    """Return a readable title for both frontmatter and legacy paper pages."""
    title = extract_heading(body) or extract_frontmatter_field(frontmatter, "title")
    if title:
        return title

    # Some imported proceedings (notably DAC 2026) start with an unmarked
    # English title before the author line instead of a Markdown H1.
    for line in body.splitlines():
        candidate = line.strip().strip("#`*_ ")
        if not candidate:
            continue
        if candidate.lower().startswith(("authors:", "authors：", "作者:", "作者：")):
            break
        if not candidate.startswith(("<", "[", "---")):
            return candidate
        break

    fallback = os.path.splitext(os.path.basename(relpath))[0]
    return re.sub(r"[-_]+", " ", fallback).strip().title()


def clean_search_text(value):
    """Flatten Markdown/HTML content into readable searchable text."""
    text = str(value or "")
    text = re.sub(r'!\[([^\]]*)\]\([^)]*\)', r'\1', text)
    text = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', text)
    text = re.sub(r'<[^>]+>', ' ', text)
    text = html.unescape(text)
    text = re.sub(r'^[>\-*+]\s*', '', text, flags=re.MULTILINE)
    text = re.sub(r'[`*_]+', '', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip().strip('-').strip()


def extract_section(body, headings):
    """Extract a level-2 Markdown section by any of the supplied headings."""
    heading_pattern = "|".join(re.escape(name) for name in headings)
    match = re.search(
        rf'^##\s+(?:{heading_pattern})\s*$',
        body,
        flags=re.MULTILINE | re.IGNORECASE,
    )
    if not match:
        return ""
    remainder = body[match.end():]
    next_heading = re.search(r'^#{1,2}\s+.+$', remainder, flags=re.MULTILINE)
    section = remainder[:next_heading.start()] if next_heading else remainder
    section = re.split(r'^---\s*$', section, maxsplit=1, flags=re.MULTILINE)[0]
    return clean_search_text(section)


def extract_chinese_title(body):
    section_title = extract_section(body, ("中文标题",))
    if section_title:
        return section_title.split("。", 1)[0].strip()

    inline = re.search(
        r'^\*\*中文标题\s*[:：]?\s*\*\*\s*[:：]?\s*(.+?)\s*$',
        body,
        flags=re.MULTILINE,
    )
    return clean_search_text(inline.group(1)) if inline else ""


def paper_sort_key(paper):
    year = re.search(r'(\d{4})', paper["conf"])
    year_value = -int(year.group(1)) if year else 0
    return (year_value, paper["conf"], paper["title"])


def normalize(tag):
    """Translate tag to English, return None to skip."""
    tag = re.sub(r"\s+", " ", tag.strip().strip("\"'"))
    compact = tag.replace(" ", "")

    if not tag or tag in SKIP_SET or compact in SKIP_SET:
        return None
    # Conference/year identifiers are navigation metadata, not research keywords.
    # Match mixed-case names too (e.g. EuroSys2026, PPoPP-2026, DAC 2026).
    if re.fullmatch(r'[A-Za-z]+[-_ ]?20\d{2}', tag):
        return None
    translated = ZH_TO_EN.get(tag, ZH_TO_EN.get(compact, None))
    if translated:
        return translated
    # Skip tags that contain Chinese characters but have no English translation
    if has_chinese(tag):
        return None
    return tag


def normalize_body_keyword(keyword):
    """Normalize a keyword extracted from paper body '关键词' fields.

    Returns a list to support bilingual expansion (Chinese term + mapped English term).
    """
    kw = re.sub(r"\s+", " ", str(keyword or "").strip())
    kw = kw.strip("\"'`*_[](){}<>「」『』").strip()
    kw = kw.strip("。．.!?;；,:：")
    if not kw:
        return []

    compact = kw.replace(" ", "")
    if kw in SKIP_SET or compact in SKIP_SET:
        return []

    # Keep original keyword (Chinese or English), then add mapped English alias if available.
    out = [kw]
    mapped = ZH_TO_EN.get(kw) or ZH_TO_EN.get(compact)
    if mapped and mapped not in out:
        out.append(mapped)
    return out


def extract_body_keywords(body):
    """Extract per-paper keywords from paper content blocks.

    Supports patterns like:
      <strong>关键词:</strong> 三维集成电路，标准单元合法化，网络流，最小位移
      **关键词**：A, B, C
    """
    if not body:
        return []

    collected = []

    html_matches = re.findall(
        r"<strong>\s*关键词\s*[:：]\s*</strong>\s*(.*?)</p>",
        body,
        flags=re.IGNORECASE | re.DOTALL,
    )
    for fragment in html_matches:
        text = re.sub(r"<[^>]+>", " ", fragment)
        text = html.unescape(text)
        collected.append(text)

    text_matches = re.findall(r"关键词\s*[:：]\s*([^\n<]+)", body)
    collected.extend(text_matches)

    if not collected:
        return []

    terms = []
    for raw in collected:
        for term in re.split(r"[，,、;；/|]", raw):
            cleaned = re.sub(r"\s+", " ", term.strip())
            if cleaned:
                terms.append(cleaned)
    return terms


def update_mkdocs_nav(per_track_raw, per_conf_stats):
    """Patch (N) counts in mkdocs.yml nav for both year-level and track-level sections.

    - Year-level  (e.g. "- HPCA 2025:")    → total papers for that conf/year
    - Track-level (e.g. "- 同态加密 (4):") → papers in that track dir
    Adds (N) if absent; updates if the number changed.
    """
    if not os.path.exists(MKDOCS_YML):
        return

    # Build conf_by_path: "HPCA/2025" -> 19
    conf_by_path = {}
    for conf_key, info in per_conf_stats.items():  # "HPCA 2025" -> {"total": N, ...}
        parts = conf_key.split()
        if len(parts) == 2:
            conf_by_path[f"{parts[0]}/{parts[1]}"] = info["total"]

    with open(MKDOCS_YML, encoding="utf-8") as f:
        lines = f.readlines()

    def format_label_with_count(label, count):
        label = label.strip()
        # If the label is quoted, keep the count inside the same quotes.
        q = re.match(r'^(["\'])(.*)\1$', label)
        if q:
            quote = q.group(1)
            inner = q.group(2).strip()
            inner = re.sub(r'\s+\(\d+\+?\)$', '', inner).strip()
            return f"{quote}{inner} ({count}){quote}"
        base = re.sub(r'\s+\(\d+\+?\)$', '', label).strip()
        return f"{base} ({count})"

    new_lines = []
    i = 0
    changed = False
    while i < len(lines):
        line = lines[i]
        # Match ANY section header (ends with bare ":" — no path after it)
        # Works for both "- Label:" and "- Label (N):"
        m = re.match(r'^(\s*)-\s+(.+?)(?:\s+\(\d+\+?\))?\s*:\s*$', line.rstrip('\n'))
        if m:
            prefix_indent = len(m.group(1))   # spaces before "-"
            label_clean  = m.group(2).strip() # label without any existing (N)
            child_indent = prefix_indent + 2  # direct children are 2 spaces deeper

            # Scan for the FIRST direct child that is a page link with index.md.
            # Stop at the first non-blank direct child if it is a sub-section header
            # (ends with bare ":"), to avoid descending into nested sections.
            track_dir = None
            j = i + 1
            while j < len(lines):
                sub = lines[j].rstrip('\n')
                if not sub.strip():
                    j += 1
                    continue
                sub_indent = len(sub) - len(sub.lstrip())
                if sub_indent < child_indent:
                    break  # left the section entirely
                if sub_indent == child_indent:
                    # Page link with index.md?
                    path_m = re.search(r':\s+(\S+/index\.md)\s*$', sub)
                    if path_m:
                        track_dir = os.path.dirname(path_m.group(1)).replace("\\", "/")
                        break
                    # Sub-section header (no path, ends with ":")?  Stop here —
                    # don't go deeper or we'd mismatch parent sections.
                    if re.search(r':\s*$', sub):
                        break
                j += 1

            if track_dir:
                path_parts = track_dir.split("/")
                new_count = None
                if len(path_parts) == 3:
                    # Track-level: HPCA/2025/fhe
                    new_count = per_track_raw.get(track_dir)
                elif len(path_parts) == 2:
                    # Conference-year level: HPCA/2025
                    new_count = conf_by_path.get(track_dir)

                if new_count is not None:
                    spaces   = ' ' * prefix_indent
                    counted_label = format_label_with_count(label_clean, new_count)
                    new_line = f"{spaces}- {counted_label}:\n"
                    if new_line != line:
                        changed = True
                    new_lines.append(new_line)
                    i += 1
                    continue

        new_lines.append(line)
        i += 1

    if changed:
        with open(MKDOCS_YML, "w", encoding="utf-8") as f:
            f.writelines(new_lines)
        print("✅ mkdocs.yml nav counts updated")
    else:
        print("✅ mkdocs.yml nav counts unchanged")


def generate():
    # tag → { count, by_conf: {conf: count}, papers: {url: paper-meta} }
    tag_data = defaultdict(
        lambda: {"count": 0, "by_conf": defaultdict(int), "papers": {}}
    )
    curated_keywords = set()
    total_papers = 0
    papers = []
    papers_without_keywords = []
    paper_meta_by_url = {}
    abstracts = []
    # Per-conference and per-track raw counts (ALL non-index .md files)
    per_conf_raw = defaultdict(int)   # e.g. {"HPCA 2025": 19}
    per_track_raw = defaultdict(int)  # e.g. {"HPCA/2025/fhe": 4}

    for root, dirs, files in os.walk(DOCS_DIR):
        # Skip non-content dirs
        dirs[:] = [
            d for d in dirs
            if d not in (
                "assets", "stylesheets", ".git", "site",
                "ccflist", "search-keyword", "search-title", "search-abstract",
                "search-custom",
            )
        ]
        for fname in files:
            if (
                fname in {"index.md", "Code-and-Artifacts.md"}
                or re.fullmatch(r"Session-\d+[A-Z]\.md", fname)
                or not fname.endswith(".md")
            ):
                continue
            fpath = os.path.join(root, fname)
            relpath = os.path.relpath(fpath, DOCS_DIR)
            parts = relpath.replace("\\", "/").split("/")
            conf = conf_from_path(relpath)

            # Always count every non-index .md as a paper (regardless of tags)
            total_papers += 1
            if len(parts) >= 2:
                conf_key = f"{parts[0].upper()} {parts[1]}"
                per_conf_raw[conf_key] += 1
            if len(parts) >= 3:
                track_key = "/".join(parts[:3])
                per_track_raw[track_key] += 1

            with open(fpath, encoding="utf-8") as f:
                content = f.read()

            fm = re.match(r"^---\s*\n(.*?)\n---", content, re.DOTALL)
            frontmatter = fm.group(1) if fm else ""
            body = content[fm.end():] if fm else content

            # Inline array: tags: ["a", "b"]
            inline = re.search(r'tags:\s*\[([^\]]+)\]', frontmatter)
            if inline:
                raw_tags = re.findall(r'["\']([^"\']+)["\']', inline.group(1))
            else:
                # Block list: tags:\n  - "a"\n  - "b"
                # The final tag line has no trailing newline when `tags:` is the
                # last frontmatter field, so accept end-of-string as a line end.
                block = re.search(
                    r'tags:\s*\n((?:[ \t]*-[^\n]*(?:\n|$))+)', frontmatter
                )
                if not block:
                    raw_tags = []
                else:
                    raw_tags = re.findall(
                        r'-\s*["\']?([^"\'#\n\[\]]+?)["\']?\s*$',
                        block.group(1), re.MULTILINE
                    )

            paper_title = extract_paper_title(content, body, frontmatter, relpath)
            paper_title_zh = extract_chinese_title(body)
            paper_desc = extract_frontmatter_field(frontmatter, "description")
            paper_url = relpath_to_url(relpath)
            paper_meta = {
                "title": paper_title,
                "title_zh": paper_title_zh,
                "url": paper_url,
                "conf": conf,
                "summary": paper_desc,
            }
            papers.append(paper_meta)

            abstract_en = extract_section(body, ("英文摘要", "English Abstract"))
            abstract_zh = extract_section(body, ("中文摘要", "Chinese Abstract"))
            abstract_other = ""
            if not abstract_en and not abstract_zh:
                abstract_other = extract_section(body, ("摘要摘录", "摘要", "Abstract"))
            if abstract_en or abstract_zh or abstract_other:
                abstracts.append({
                    "title": paper_title,
                    "title_zh": paper_title_zh,
                    "url": paper_url,
                    "conf": conf,
                    "abstract_en": abstract_en,
                    "abstract_zh": abstract_zh,
                    "abstract_other": abstract_other,
                })

            seen_tags = set()
            for raw in raw_tags:
                en = normalize(raw.strip())
                if not en or en in seen_tags:
                    continue
                seen_tags.add(en)
                tag_data[en]["count"] += 1
                tag_data[en]["by_conf"][conf] += 1
                tag_data[en]["papers"][paper_url] = paper_meta
                curated_keywords.add(en)

            # Detailed per-paper keywords from body (e.g. DAC 2025 "关键词" field)
            seen_body_terms = set()
            body_keywords = extract_body_keywords(body)
            if body_keywords:
                for raw_kw in body_keywords:
                    for keyword in normalize_body_keyword(raw_kw):
                        if keyword in seen_body_terms:
                            continue
                        seen_body_terms.add(keyword)
                        tag_data[keyword]["count"] += 1
                        tag_data[keyword]["by_conf"][conf] += 1
                        tag_data[keyword]["papers"][paper_url] = paper_meta
                        curated_keywords.add(keyword)

            if not seen_tags and not seen_body_terms:
                # No tags and no 关键词 field: derive keywords from title/abstract
                papers_without_keywords.append({
                    "url": paper_url,
                    "title": paper_title,
                    "title_zh": paper_title_zh,
                    "abstract_en": abstract_en,
                    "abstract_zh": abstract_zh,
                })
                paper_meta_by_url[paper_url] = paper_meta

    # Fill in keywords for papers that carry none, using the curated store
    auto_aliases = defaultdict(set)
    if papers_without_keywords:
        _, resolved, _ = auto_keywords.ensure_entries(
            papers_without_keywords,
            {p["url"] for p in papers},
            refresh=AUTO_KEYWORDS_REFRESH,
        )
        applied = 0
        for url, pairs in resolved.items():
            meta = paper_meta_by_url.get(url)
            if not meta or not pairs:
                continue
            for en, zh in pairs:
                tag_data[en]["count"] += 1
                tag_data[en]["by_conf"][meta["conf"]] += 1
                tag_data[en]["papers"][url] = meta
                if zh:
                    auto_aliases[en].add(zh)
            applied += 1
        print(
            f"✅ 无关键词论文 {len(papers_without_keywords)} 篇，"
            f"已补全 {applied} 篇"
        )

    # Build output list with trend calculation
    # Bilingual aliases keep a Chinese query ("量化") able to reach an English
    # keyword ("Quantization") and vice versa, since only ZH_TO_EN is available
    # at build time and the client has no dictionary of its own.
    zh_aliases = defaultdict(list)
    for zh_term, en_term in ZH_TO_EN.items():
        zh_aliases[en_term].append(zh_term)

    keywords = []
    for text, info in tag_data.items():
        count_2025 = sum(v for k, v in info["by_conf"].items() if "2025" in k)
        count_2026 = sum(v for k, v in info["by_conf"].items() if "2026" in k)

        if count_2026 > count_2025:
            trend = 1   # rising
        elif count_2025 > count_2026:
            trend = -1  # declining
        else:
            trend = 0   # stable

        # Conference info string for tooltip
        conf_parts = [
            f"{c} ({n} paper{'s' if n > 1 else ''})"
            for c, n in sorted(info["by_conf"].items())
        ]

        aliases = set(zh_aliases.get(text, ()))
        aliases.update(auto_aliases.get(text, ()))
        mapped_en = ZH_TO_EN.get(text)
        if mapped_en:
            aliases.add(mapped_en)
        aliases.discard(text)

        keywords.append({
            "text":        text,
            "count":       info["count"],
            "trend":       trend,
            "conf_info":   " · ".join(conf_parts),
            "search_term": text,
            "aliases":     sorted(aliases),
            "auto":        text not in curated_keywords,
            "papers":      sorted(info["papers"].values(), key=paper_sort_key),
        })

    # Sort by count descending and keep the full keyword set for the homepage table
    keywords.sort(key=lambda x: (-x["count"], x["text"]))
    papers.sort(key=paper_sort_key)
    abstracts.sort(key=paper_sort_key)

    # ── Build stats section ──────────────────────────────────────────────
    # conferences_count: top-level conf dirs in docs/ (e.g. HPCA, ISCA, ...)
    conf_dirs = [
        d for d in os.listdir(DOCS_DIR)
        if os.path.isdir(os.path.join(DOCS_DIR, d))
        and d not in (
            "assets", "stylesheets", ".git", "site",
            "ccflist", "search-keyword", "search-title", "search-abstract",
            "search-custom",
        )
    ]
    conferences_count = len(conf_dirs)

    # per_conf summary: total papers + track count per "CONF YEAR"
    per_conf_stats = {}
    for conf_key, total in sorted(per_conf_raw.items()):
        # tracks = unique track dirs under this conf/year that have papers
        prefix = conf_key.replace(" ", "/", 1).replace(" ", "/") + "/"
        tracks_with_papers = {
            k.split("/")[2]
            for k in per_track_raw
            if k.startswith(conf_key.replace(" ", "/", 1) + "/")
        }
        per_conf_stats[conf_key] = {
            "total": total,
            "tracks": len(tracks_with_papers),
        }

    # directions_count: keyword entries shown on homepage direction table
    canonical_tracks = {
        TRACK_CANONICAL.get(k.split("/")[2], k.split("/")[2])
        for k in per_track_raw
        if per_track_raw[k] > 0 and len(k.split("/")) >= 3
    }
    directions_count = len(keywords)

    stats = {
        "total_papers":       total_papers,
        "conferences_count":  conferences_count,
        "directions_count":   directions_count,
        "track_directions_count": len(canonical_tracks),
        "keywords_count":     len(keywords),
        "per_conf":           per_conf_stats,
        "per_track":          dict(per_track_raw),
    }

    paper_content_hash = compute_paper_hash(papers)
    paper_data = {
        "updated":      datetime.now().strftime("%Y-%m-%d"),
        "content_hash": paper_content_hash,
        "total_papers": len(papers),
        "papers":       papers,
    }
    previous_papers = None
    if os.path.exists(PAPER_OUTPUT):
        try:
            with open(PAPER_OUTPUT, encoding="utf-8") as f:
                previous_papers = json.load(f)
        except Exception:
            previous_papers = None

    if previous_papers and previous_papers.get("content_hash") == paper_content_hash:
        print(f"✅ paper_data.json unchanged: {len(papers)} paper titles")
    else:
        os.makedirs(os.path.dirname(PAPER_OUTPUT), exist_ok=True)
        with open(PAPER_OUTPUT, "w", encoding="utf-8") as f:
            json.dump(paper_data, f, ensure_ascii=False, indent=2)
        print(f"✅ paper_data.json updated: {len(papers)} paper titles")

    abstract_content_hash = compute_paper_hash(abstracts)
    abstract_data = {
        "updated":        datetime.now().strftime("%Y-%m-%d"),
        "content_hash":   abstract_content_hash,
        "total_abstracts": len(abstracts),
        "papers":         abstracts,
    }
    previous_abstracts = None
    if os.path.exists(ABSTRACT_OUTPUT):
        try:
            with open(ABSTRACT_OUTPUT, encoding="utf-8") as f:
                previous_abstracts = json.load(f)
        except Exception:
            previous_abstracts = None

    if previous_abstracts and previous_abstracts.get("content_hash") == abstract_content_hash:
        print(f"✅ abstract_data.json unchanged: {len(abstracts)} searchable abstracts")
    else:
        os.makedirs(os.path.dirname(ABSTRACT_OUTPUT), exist_ok=True)
        with open(ABSTRACT_OUTPUT, "w", encoding="utf-8") as f:
            json.dump(abstract_data, f, ensure_ascii=False, indent=2)
        print(f"✅ abstract_data.json updated: {len(abstracts)} searchable abstracts")

    content_hash = compute_content_hash(total_papers, keywords, stats)
    previous = None
    if os.path.exists(OUTPUT):
        try:
            with open(OUTPUT, encoding="utf-8") as f:
                previous = json.load(f)
        except Exception:
            previous = None

    if previous and previous.get("content_hash") == content_hash:
        print(
            f"✅ word_data.json unchanged: {len(keywords)} keywords from {total_papers} papers"
        )
        update_mkdocs_nav(per_track_raw, per_conf_stats)
        return previous

    data = {
        "updated":      datetime.now().strftime("%Y-%m-%d"),
        "content_hash": content_hash,
        "total_papers": total_papers,
        "stats":        stats,
        "keywords":     keywords,
    }

    os.makedirs(os.path.dirname(OUTPUT), exist_ok=True)
    with open(OUTPUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"✅ word_data.json updated: {len(keywords)} keywords from {total_papers} papers")
    update_mkdocs_nav(per_track_raw, per_conf_stats)
    return data


if __name__ == "__main__":
    generate()
