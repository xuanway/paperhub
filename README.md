# 📚 PaperHub

PaperHub 是一个学术文献检索与知识归档平台，聚焦中国计算机学会（CCF）推荐的「计算机体系结构／并行与分布计算／存储系统」领域 A 类国际学术会议，助力学术前沿追踪与科研知识积累。

- 🌐 **在线平台：** [PaperHub: https://xuanway.github.io](https://xuanway.github.io/paperhub/)
- 💻 **项目仓库：** [GitHub: https://github.com/xuanway/paperhub](https://github.com/xuanway/paperhub)

## 🎓 收录会议 | Conference Coverage

| 会议简称 | 中文名称 | 英文全称 |
| :--- | :--- | :--- |
| **HPCA** | 高性能计算机体系结构国际研讨会 | IEEE International Symposium on High-Performance Computer Architecture |
| **ISCA** | 计算机体系结构国际研讨会 | International Symposium on Computer Architecture |
| **MICRO** | 微体系结构国际研讨会 | IEEE/ACM International Symposium on Microarchitecture |
| **ASPLOS** | 编程语言与操作系统体系结构支持国际会议 | ACM International Conference on Architectural Support for Programming Languages and Operating Systems |
| **DAC** | 设计自动化大会 | Design Automation Conference |
| **FAST** | 文件与存储技术会议 | USENIX Conference on File and Storage Technologies |
| **SC** | 高性能计算、网络、存储与分析国际会议 | International Conference for High Performance Computing, Networking, Storage, and Analysis |
| **EuroSys** | 欧洲计算机系统会议 | European Conference on Computer Systems |
| **PPoPP** | 并行编程原理与实践年度研讨会 | ACM SIGPLAN Annual Symposium on Principles and Practice of Parallel Programming |
| **ATC** | 年度技术会议 | USENIX Annual Technical Conference |
| **HPDC** | 高性能并行与分布式计算国际研讨会 | ACM International Symposium on High-Performance Parallel and Distributed Computing |

## 🛠️ 本地测试 | Testing

在仓库的虚拟环境中安装依赖项:
```bash
python3 -m venv .venv && .venv/bin/python -m pip install -r requirements.txt
```

构建静态网站并启动本地服务：

```bash
mkdocs build  # .venv/bin/mkdocs build
cd site
python3 -m http.server 8124
```

访问：[http://127.0.0.1:8124/](http://127.0.0.1:8124/)


## 📄 许可协议 | License

本项目内容采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 知识共享许可协议。
