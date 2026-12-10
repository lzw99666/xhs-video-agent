# 8G 显卡跑 4bit，模型笨多少

模型量化，是把参数从 16 位浮点压到更低的位宽。4-bit 之所以成了社区默认档，不只是因为体积小，而是它刚好落在体积与质量的拐点上。

先看体积。以 Llama-3.1-8B 为例，同一仓库里：32 位版 32.1GB，Q8_0 8.54GB，Q4_K_M 4.92GB，Q2_K 3.18GB。按 llama.cpp 官方的对照表，F16 版 14.96GiB，Q4_K_M 4.58GiB，只剩三成。

质量怎么衡量？llama.cpp 作者在上游 k-quants 合并请求里，用 LLaMA 7B 跑了 wikitext 测试：F16 困惑度 5.9066，Q4_K_M 5.9601，只高 0.91%；Q3_K_M 高 4.1%；Q2_K 高 14.7%。困惑度衡量的是模型对下一个词的意外程度，同一个模型内部可以横向比较，跨模型不能直接比。

4-bit 成为默认还有一层原因。Dettmers 的 ICML 2023 论文做了三万五千多组实验，结论是：固定总比特数时，4-bit 几乎普遍最优；到 3-bit 性能开始反向下降；总占用相同时，60B 的 4-bit 模型比 30B 的 8-bit 模型更准。换句话说，省下来的显存，优先拿去换更大的模型，而不是换更高的精度。

回到 8G 显卡。7B 模型的 Q4_K_M 权重约 4GB，加上上下文缓存仍能全量放进 8G；14B 的 Q4 约 8GB，权重就占满了整张卡，装不下，除非把一部分层卸载到内存。所以 8G 卡的现实选择是 7B 到 8B 的 Q4，不是硬上 14B。

可执行建议：下载认准 Q4_K_M；用 `ollama show <模型名>` 看 `quantization_level` 核对；数字、日期、代码这类精确任务，用 Q6 或 Q8 再核一遍。4-bit 的损失是百分之一量级，真正会答非所问的是 2-bit。

来源：llama.cpp `tools/quantize/README.md` 与 PR #1684；Dettmers & Zettlemoyer, ICML 2023（arXiv:2212.09720）；Hugging Face `bartowski/Meta-Llama-3.1-8B-Instruct-GGUF` 文件列表；Ollama 文档。数据采集于 2026-12-02。
