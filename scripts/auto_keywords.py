#!/usr/bin/env python3
"""Bilingual keyword fallback for papers that carry no tags or 关键词 field.

Papers imported without frontmatter tags (e.g. the DAC 2026 batch) would never
appear in keyword search.  This module derives five Chinese/English keyword
pairs from the paper title and abstract, and stores them in a dedicated,
review-friendly JSON file so the result stays stable across builds and can be
hand-edited when the automatic choice is not ideal.

Run directly to (re)build the store:
    python3 scripts/auto_keywords.py            # add missing papers only
    python3 scripts/auto_keywords.py --refresh  # re-extract every auto entry
"""

import json
import os
import re
import sys
from collections import Counter

STORE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "keyword_overrides.json")

KEYWORDS_PER_PAPER = 5
STORE_VERSION = 1

# Bilingual glossary: (Chinese term, English term).  Matching either language in
# a paper's text scores the pair, so a single hit yields both spellings.
GLOSSARY = [
    # ── AI / machine learning ───────────────────────────────────────────────
    ("大语言模型", "LLM"),
    ("大模型", "Large Language Model"),
    ("推理", "Inference"),
    ("训练", "Training"),
    ("微调", "Fine-Tuning"),
    ("量化", "Quantization"),
    ("后训练量化", "Post-Training Quantization"),
    ("混合精度", "Mixed Precision"),
    ("低比特", "Low-Bit"),
    ("量化感知训练", "Quantization-Aware Training"),
    ("稀疏化", "Sparsification"),
    ("稀疏性", "Sparsity"),
    ("剪枝", "Pruning"),
    ("知识蒸馏", "Knowledge Distillation"),
    ("注意力机制", "Attention"),
    ("自注意力", "Self-Attention"),
    ("混合专家", "Mixture of Experts"),
    ("扩散模型", "Diffusion Model"),
    ("图神经网络", "Graph Neural Network"),
    ("卷积神经网络", "Convolutional Neural Network"),
    ("视觉语言模型", "Vision-Language Model"),
    ("长上下文", "Long Context"),
    ("键值缓存", "KV Cache"),
    ("检索增强生成", "Retrieval-Augmented Generation"),
    ("推测解码", "Speculative Decoding"),
    ("模型并行", "Model Parallelism"),
    ("数据并行", "Data Parallelism"),
    ("流水线并行", "Pipeline Parallelism"),
    ("分布式训练", "Distributed Training"),
    ("张量核心", "Tensor Core"),
    ("神经网络", "Neural Network"),
    ("深度神经网络", "Deep Neural Network"),
    ("生成式模型", "Generative Model"),
    ("强化学习", "Reinforcement Learning"),
    ("边缘推理", "Edge Inference"),
    ("端侧", "On-Device"),
    ("模型服务", "Model Serving"),
    ("吞吐", "Throughput"),
    ("延迟", "Latency"),
    ("能效", "Energy Efficiency"),
    ("神经网络加速器", "Neural Network Accelerator"),
    ("大语言模型推理", "LLM Inference"),
    ("提示词", "Prompt"),
    ("令牌", "Token"),
    ("嵌入", "Embedding"),
    ("激活值", "Activation"),
    ("权重", "Weight"),
    ("精度", "Precision"),
    ("浮点", "Floating Point"),
    ("定点", "Fixed Point"),
    ("矩阵乘", "Matrix Multiplication"),
    ("卷积", "Convolution"),
    ("图计算", "Graph Processing"),
    ("推荐系统", "Recommendation System"),
    ("目标检测", "Object Detection"),
    ("视频生成", "Video Generation"),
    ("图像生成", "Image Generation"),
    ("语音识别", "Speech Recognition"),
    ("贝叶斯", "Bayesian"),
    ("不确定性", "Uncertainty"),
    ("近似计算", "Approximate Computing"),
    ("模型压缩", "Model Compression"),
    ("算子融合", "Operator Fusion"),
    ("编译优化", "Compiler Optimization"),
    ("自动调优", "Auto-Tuning"),
    # ── architecture ───────────────────────────────────────────────────────
    ("处理器", "Processor"),
    ("微架构", "Microarchitecture"),
    ("指令集", "Instruction Set"),
    ("流水线", "Pipeline"),
    ("分支预测", "Branch Prediction"),
    ("推测执行", "Speculative Execution"),
    ("乱序执行", "Out-of-Order Execution"),
    ("缓存", "Cache"),
    ("末级缓存", "Last-Level Cache"),
    ("缓存替换", "Cache Replacement"),
    ("预取", "Prefetching"),
    ("缓存一致性", "Cache Coherence"),
    ("片上网络", "Network-on-Chip"),
    ("互连", "Interconnect"),
    ("内存", "Memory"),
    ("主存", "Main Memory"),
    ("高带宽内存", "High Bandwidth Memory"),
    ("动态随机存储器", "DRAM"),
    ("静态随机存储器", "SRAM"),
    ("三维堆叠", "3D Stacking"),
    ("芯粒", "Chiplet"),
    ("小芯片", "Chiplet"),
    ("加速器", "Accelerator"),
    ("领域专用架构", "Domain-Specific Architecture"),
    ("脉动阵列", "Systolic Array"),
    ("数据流", "Dataflow"),
    ("编译器", "Compiler"),
    ("访存", "Memory Access"),
    ("带宽", "Bandwidth"),
    ("虚拟内存", "Virtual Memory"),
    ("页表", "Page Table"),
    ("地址转换", "Address Translation"),
    ("直接内存访问", "DMA"),
    ("众核", "Many-Core"),
    ("多核", "Multi-Core"),
    ("异构计算", "Heterogeneous Computing"),
    ("可重构", "Reconfigurable"),
    ("存内计算", "Processing-in-Memory"),
    ("近存计算", "Near-Memory Computing"),
    ("计算存储", "In-Storage Computing"),
    ("模拟计算", "Analog Computing"),
    ("光子计算", "Photonic Computing"),
    ("神经形态计算", "Neuromorphic Computing"),
    ("忆阻器", "Memristor"),
    ("交叉阵列", "Crossbar Array"),
    ("寄存器", "Register"),
    ("调度", "Scheduling"),
    ("虚拟化", "Virtualization"),
    ("操作系统", "Operating System"),
    ("内核", "Kernel"),
    ("容器", "Container"),
    ("虚拟机", "Virtual Machine"),
    ("文件系统", "File System"),
    ("存储", "Storage"),
    ("固态硬盘", "SSD"),
    ("闪存", "Flash Memory"),
    ("持久内存", "Persistent Memory"),
    ("纠错码", "Error Correction Code"),
    ("纠删码", "Erasure Coding"),
    ("数据压缩", "Data Compression"),
    ("去重", "Deduplication"),
    ("垃圾回收", "Garbage Collection"),
    ("磨损均衡", "Wear Leveling"),
    ("可靠性", "Reliability"),
    ("容错", "Fault Tolerance"),
    ("功耗", "Power"),
    ("能耗", "Energy"),
    ("散热", "Thermal"),
    ("电压", "Voltage"),
    ("时钟", "Clock"),
    ("时序", "Timing"),
    ("布线", "Routing"),
    ("布局", "Placement"),
    ("物理设计", "Physical Design"),
    ("逻辑综合", "Logic Synthesis"),
    ("高层次综合", "High-Level Synthesis"),
    ("形式化验证", "Formal Verification"),
    ("验证", "Verification"),
    ("仿真", "Simulation"),
    ("测试", "Testing"),
    ("良率", "Yield"),
    ("工艺", "Technology Node"),
    ("晶体管", "Transistor"),
    ("封装", "Packaging"),
    ("中介层", "Interposer"),
    ("片上系统", "System-on-Chip"),
    ("协处理器", "Coprocessor"),
    ("现场可编程门阵列", "FPGA"),
    ("图形处理器", "GPU"),
    ("专用集成电路", "ASIC"),
    ("粗粒度可重构阵列", "CGRA"),
    ("神经网络处理器", "NPU"),
    ("光互连", "Optical Interconnect"),
    ("电源管理", "Power Management"),
    ("动态电压频率调节", "DVFS"),
    ("热管理", "Thermal Management"),
    ("老化", "Aging"),
    ("故障注入", "Fault Injection"),
    ("软错误", "Soft Error"),
    ("误差", "Error"),
    ("误码", "Bit Error"),
    ("校验", "Parity"),
    ("磨损", "Wear"),
    ("寿命", "Lifetime"),
    ("断言", "Assertion"),
    ("数据合成", "Data Synthesis"),
    ("自然语言", "Natural Language"),
    ("校正", "Correction"),
    ("推测", "Speculation"),
    ("饱和", "Saturation"),
    ("负载均衡", "Load Balancing"),
    ("资源管理", "Resource Management"),
    ("性能建模", "Performance Modeling"),
    ("模拟器", "Simulator"),
    ("基准测试", "Benchmark"),
    ("数据集", "Dataset"),
    # ── systems / cloud ───────────────────────────────────────────────────
    ("云计算", "Cloud Computing"),
    ("数据中心", "Data Center"),
    ("微服务", "Microservice"),
    ("无服务器", "Serverless"),
    ("分布式系统", "Distributed System"),
    ("一致性", "Consistency"),
    ("复制", "Replication"),
    ("容灾", "Disaster Recovery"),
    ("事务", "Transaction"),
    ("数据库", "Database"),
    ("键值存储", "Key-Value Store"),
    ("网络", "Network"),
    ("远程过程调用", "Remote Procedure Call"),
    ("远程直接内存访问", "RDMA"),
    ("智能网卡", "SmartNIC"),
    ("网内计算", "In-Network Computing"),
    ("协议栈", "Protocol Stack"),
    ("卸载", "Offload"),
    ("带宽利用率", "Bandwidth Utilization"),
    ("多租户", "Multi-Tenancy"),
    ("抢占", "Preemption"),
    ("服务质量", "Quality of Service"),
    # ── security / privacy ────────────────────────────────────────────────
    ("硬件安全", "Hardware Security"),
    ("侧信道", "Side Channel"),
    ("侧信道攻击", "Side-Channel Attack"),
    ("可信执行环境", "Trusted Execution Environment"),
    ("同态加密", "Homomorphic Encryption"),
    ("安全多方计算", "Secure Multi-Party Computation"),
    ("零知识证明", "Zero-Knowledge Proof"),
    ("隐私计算", "Privacy-Preserving Computing"),
    ("内存安全", "Memory Safety"),
    ("行锤", "Rowhammer"),
    ("加密", "Encryption"),
    ("认证", "Authentication"),
    ("完整性", "Integrity"),
    ("攻击", "Attack"),
    ("防御", "Defense"),
    ("隔离", "Isolation"),
    ("访问控制", "Access Control"),
    ("恶意软件", "Malware"),
    ("漏洞", "Vulnerability"),
    ("模糊测试", "Fuzzing"),
    ("对抗攻击", "Adversarial Attack"),
    ("水印", "Watermark"),
    # ── quantum ───────────────────────────────────────────────────────────
    ("量子计算", "Quantum Computing"),
    ("量子比特", "Qubit"),
    ("量子电路", "Quantum Circuit"),
    ("量子纠错", "Quantum Error Correction"),
    ("量子编译器", "Quantum Compiler"),
    ("超导", "Superconducting"),
    ("低温", "Cryogenic"),
    ("量子模拟", "Quantum Simulation"),
    ("变分量子线路", "Variational Quantum Circuit"),
    ("量子退火", "Quantum Annealing"),
    ("量子化学", "Quantum Chemistry"),
    # ── EDA / hardware design ─────────────────────────────────────────────
    ("设计自动化", "Design Automation"),
    ("硬件描述语言", "Hardware Description Language"),
    ("寄存器传输级", "RTL"),
    ("断言生成", "Assertion Generation"),
    ("模型检查", "Model Checking"),
    ("可满足性求解", "SAT Solving"),
    ("布尔匹配", "Boolean Matching"),
    ("等效性检查", "Equivalence Checking"),
    ("功耗分析", "Power Analysis"),
    ("静态时序分析", "Static Timing Analysis"),
    ("时钟树", "Clock Tree"),
    ("电源网络", "Power Delivery Network"),
    ("三维集成", "3D Integration"),
    ("仿真器", "Emulator"),
    ("硬件加速仿真", "Hardware-Accelerated Simulation"),
    ("自动生成", "Automated Generation"),
    ("设计空间探索", "Design Space Exploration"),
    ("优化", "Optimization"),
    # ── general / cross-cutting ───────────────────────────────────────────
    ("综合", "Synthesis"),
    ("划分", "Partitioning"),
    ("超图", "Hypergraph"),
    ("代码", "Code"),
    ("量子", "Quantum"),
    ("修复", "Repair"),
    ("标准单元", "Standard Cell"),
    ("模拟", "Analog"),
    ("电路", "Circuit"),
    ("架构", "Architecture"),
    ("门级", "Gate"),
    ("设计空间", "Design Space"),
    ("层次", "Hierarchy"),
    ("语义", "Semantic"),
    ("链", "Chain"),
    ("布尔", "Boolean"),
    ("控制", "Control"),
    ("输入", "Input"),
    ("异常", "Anomaly"),
    ("应用", "Application"),
    ("缺陷", "Bug"),
    ("流程", "Flow"),
    ("生产", "Production"),
    ("分布", "Distribution"),
    ("服务", "Service"),
    ("资源", "Resource"),
    ("系统调用", "Syscall"),
    ("排序", "Ordering"),
    ("模型", "Model"),
    ("帧", "Frame"),
    ("编译", "Compilation"),
    ("模板匹配", "Template Matching"),
    ("页表遍历", "Page Table Walk"),
    ("大数据", "Big Data"),
    ("深度学习框架", "Deep Learning Framework"),
    ("算子", "Operator"),
    ("交换性", "Commutativity"),
    ("表示", "Representation"),
    ("并行性", "Parallelism"),
    # ── additional domain terms ───────────────────────────────────────────
    ("字面量", "Literal"),
    ("电磁", "Electromagnetic"),
    ("周期性", "Periodic"),
    ("数据包", "Packet"),
    ("内容", "Content"),
    ("感知", "Awareness"),
    ("恢复", "Recovery"),
    ("丢失", "Loss"),
    ("补丁", "Patching"),
    ("触摸屏", "Touchscreen"),
    ("卫星", "Satellite"),
    ("压缩", "Compression"),
    ("轨迹", "Trajectory"),
    ("手写", "Handwritten"),
    ("映射", "Mapping"),
    ("导航", "Navigation"),
    ("语义通信", "Semantic Communication"),
    ("编码", "Encoding"),
    ("解码", "Decoding"),
    ("采样", "Sampling"),
    ("哈希", "Hash"),
    ("索引", "Index"),
    ("队列", "Queue"),
    ("优先级", "Priority"),
    ("缓冲区", "Buffer"),
    ("分布式", "Distributed"),
    ("微秒", "Microsecond"),
    ("纹理", "Texture"),
    ("渲染", "Rendering"),
    ("图元", "Primitive"),
    ("光线追踪", "Ray Tracing"),
    ("点云", "Point Cloud"),
    ("高斯泼溅", "Gaussian Splatting"),
    ("大语言模型服务", "LLM Serving"),
    ("专家并行", "Expert Parallelism"),
    ("张量并行", "Tensor Parallelism"),
    ("算子", "Operator"),
    ("理论分析", "Theoretical Analysis"),
    ("实证研究", "Empirical Study"),
    ("迁移", "Migration"),
    ("填充", "Fill"),
    ("可布线性", "Routability"),
    ("丢弃", "Dropping"),
    ("可满足性", "SAT"),
    ("密码学", "Cryptography"),
    ("子空间", "Subspace"),
    ("投影", "Projection"),
    ("计算", "Computation"),
    ("瓦片", "Tile"),
    ("决策", "Decision"),
    ("并行", "Parallel"),
    ("补偿", "Compensation"),
    ("分块", "Tiling"),
    ("RISC-V", "RISC-V"),
    ("PPV", "PPV"),
]

_STOPWORDS = {
    "a", "an", "the", "of", "for", "and", "or", "in", "on", "with", "to", "via",
    "using", "based", "toward", "towards", "by", "from", "at", "as", "is", "are",
    "we", "our", "this", "that", "these", "those", "it", "its", "be", "can",
    "new", "novel", "efficient", "high", "low", "fast", "accurate", "better",
    "approach", "method", "framework", "system", "design", "paper", "study",
    "enabling", "achieving", "improving", "reducing", "scaling",
}


def _normalize_en(text):
    """Lowercase English text into single-space separated alphanumeric tokens."""
    text = str(text or "").lower().replace("&", " and ")
    text = re.sub(r"[^a-z0-9+#]+", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def _en_tokens(text):
    return [tok for tok in _normalize_en(text).split(" ") if tok]


def build_term_index():
    """Map normalized English term -> {en, zh} for 1..4 token phrases."""
    index = {}
    for zh, en in GLOSSARY:
        key = _normalize_en(en)
        if not key:
            continue
        index.setdefault(key, {"en": en, "zh": zh})
    return index


def _lookup_term(index, tokens):
    """Glossary lookup with plural tolerance ("LLMs" → "LLM", "caches" → "cache")."""
    term = index.get(" ".join(tokens))
    if term:
        return term
    last = tokens[-1]
    for suffix in ("es", "s"):
        if last.endswith(suffix) and len(last) - len(suffix) >= 2:
            stem = tokens[:-1] + [last[:-len(suffix)]]
            term = index.get(" ".join(stem))
            if term:
                return term
    return None


def _count_en_phrases(tokens, index):
    """Count glossary term occurrences in a token stream (max phrase length 4)."""
    counts = Counter()
    length = len(tokens)
    for i in range(length):
        for size in range(1, 5):
            if i + size > length:
                break
            term = _lookup_term(index, tokens[i:i + size])
            if term:
                counts[term["en"]] += 1
    return counts


def _count_zh_terms(text, pairs):
    counts = Counter()
    for zh, en in pairs:
        if zh and zh in text:
            counts[en] += text.count(zh)
    return counts


def _conflicts(candidate_en, selected_en):
    """Reject near-duplicate terms ("Quantization" vs "Block Quantization")."""
    low = candidate_en.lower()
    for chosen in selected_en:
        other = chosen.lower()
        if low == other or low in other or other in low:
            return True
    return False


def extract_keywords(title_en="", title_zh="", abstract_en="", abstract_zh="",
                     limit=KEYWORDS_PER_PAPER):
    """Derive up to `limit` bilingual keyword pairs from title and abstract."""
    index = build_term_index()
    en_title = _count_en_phrases(_en_tokens(title_en), index)
    en_abstract = _count_en_phrases(_en_tokens(abstract_en), index)
    zh_title = _count_zh_terms(str(title_zh or ""), GLOSSARY)
    zh_abstract = _count_zh_terms(str(abstract_zh or ""), GLOSSARY)

    scores = Counter()
    for en in set(en_title) | set(en_abstract) | set(zh_title) | set(zh_abstract):
        score = 0
        score += 9 * min(en_title.get(en, 0), 2)
        score += 5 * min(zh_title.get(en, 0), 2)
        score += 3 * min(en_abstract.get(en, 0), 4)
        score += 3 * min(zh_abstract.get(en, 0), 4)
        if score:
            scores[en] = score

    picked = []
    for en, _score in scores.most_common():
        if len(picked) >= limit:
            break
        if _conflicts(en, [item["en"] for item in picked]):
            continue
        picked.append({"en": en, "zh": index[_normalize_en(en)]["zh"]})

    if len(picked) < limit:
        picked.extend(_fill_from_title(title_en, abstract_en, picked, limit))
    return picked


def _paper_name_tokens(title_en):
    """Tokens belonging to the paper's own name.

    A title usually separates its name with ':' or '('; without a delimiter only
    a brand-like first word (all caps or inner capitals) counts as a name.
    """
    title = str(title_en or "")
    parts = re.split(r"[:(\[]", title, maxsplit=1)
    if len(parts) > 1:
        return {tok for tok in _normalize_en(parts[0]).split(" ") if tok}
    first = re.match(r"^\s*(\S+)", title)
    if first:
        word = first.group(1).strip(",.;")
        if re.search(r"[A-Z]", word[1:]) or (word.isupper() and len(word) >= 3):
            return {tok for tok in _normalize_en(word).split(" ") if tok}
    return set()


def _fill_from_title(title_en, abstract_en, picked, limit):
    """Last-resort fillers: title phrases that the abstract actually repeats."""
    used = {item["en"].lower() for item in picked}
    name_tokens = _paper_name_tokens(title_en)
    abstract_tokens = _en_tokens(abstract_en)
    abstract_counts = Counter(abstract_tokens)
    title_tokens = _en_tokens(title_en)

    candidates = Counter()
    for i in range(len(title_tokens)):
        for size in (2, 1):
            chunk = title_tokens[i:i + size]
            if len(chunk) != size:
                continue
            if any(tok in _STOPWORDS or tok in name_tokens or len(tok) < 3 for tok in chunk):
                continue
            phrase = " ".join(chunk)
            hits = abstract_counts.get(phrase, 0)
            if not hits and size == 1:
                for suffix in ("es", "s"):
                    if chunk[0].endswith(suffix):
                        hits = abstract_counts.get(chunk[0][:-len(suffix)], 0)
                        if hits:
                            break
            if hits < 1:
                continue
            candidates[phrase] += 2 * min(hits, 4) + size

    fillers = []
    for phrase, score in candidates.most_common():
        if len(picked) + len(fillers) >= limit:
            break
        if _conflicts(phrase, list(used)):
            continue
        used.add(phrase)
        fillers.append({"en": phrase.title(), "zh": ""})
    return fillers


def load_store(path=STORE):
    if not os.path.exists(path):
        return {"version": STORE_VERSION, "note": NOTE, "papers": {}}
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    data.setdefault("version", STORE_VERSION)
    data.setdefault("papers", {})
    return data


def save_store(data, path=STORE):
    payload = {
        "version": STORE_VERSION,
        "note": NOTE,
        "papers": dict(sorted(data["papers"].items())),
    }
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, path)


NOTE = (
    "Keywords for papers that ship without frontmatter tags or a 关键词 field. "
    "Entries are generated from the paper title and abstract by "
    "scripts/auto_keywords.py and can be edited by hand; set "
    '"source": "manual" to keep an entry across regenerations.'
)


def entry_keywords(entry):
    """Return [(en, zh)] pairs from a store entry, dropping malformed items."""
    pairs = []
    for item in (entry or {}).get("keywords", []):
        en = str(item.get("en") or "").strip()
        zh = str(item.get("zh") or "").strip()
        if en or zh:
            pairs.append((en, zh))
    return pairs


def ensure_entries(papers, all_urls, refresh=False, path=STORE):
    """Create store entries for papers that still have no keywords.

    `papers` yields dicts with title/title_zh/abstract_en/abstract_zh/url.
    Entries marked manual are never overwritten; automatic entries for papers
    that gained real tags are dropped so the store stays minimal.
    Returns (store, {url: [(en, zh), ...]}, changed).
    """
    store = load_store(path)
    entries = store["papers"]
    changed = False
    resolved = {}
    auto_keep = {paper["url"] for paper in papers}

    for paper in papers:
        url = paper["url"]
        entry = entries.get(url)

        if entry and entry.get("source") == "manual":
            resolved[url] = entry_keywords(entry)
            continue
        if entry and not refresh:
            resolved[url] = entry_keywords(entry)
            continue

        keywords = extract_keywords(
            paper.get("title", ""), paper.get("title_zh", ""),
            paper.get("abstract_en", ""), paper.get("abstract_zh", ""),
        )
        if not keywords:
            resolved[url] = []
            continue

        entries[url] = {
            "title": paper.get("title", ""),
            "source": "auto",
            "keywords": keywords,
        }
        resolved[url] = [(item["en"], item["zh"]) for item in keywords]
        changed = True

    for url, entry in list(entries.items()):
        if entry.get("source") == "manual":
            if url not in all_urls:
                del entries[url]
                changed = True
        elif url not in auto_keep:
            del entries[url]
            changed = True

    if changed:
        save_store(store, path)
    return store, resolved, changed


def main(argv):
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import gen_wordcloud_data as gwd

    if "--refresh" in argv:
        store = load_store()
        for url, entry in list(store["papers"].items()):
            if entry.get("source") != "manual":
                del store["papers"][url]
        save_store(store)
        gwd.AUTO_KEYWORDS_REFRESH = True

    gwd.generate()

    store = load_store()
    entries = store["papers"]
    auto = sum(1 for e in entries.values() if e.get("source") != "manual")
    print(f"keyword_overrides.json: {len(entries)} 条（自动 {auto}，手工 {len(entries) - auto}）")


if __name__ == "__main__":
    main(sys.argv[1:])
