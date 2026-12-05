# 參考資料：遊戲相關的 AI × 數位訊號處理（DSP）論文

> 查詢日期：2026-12-05（第二輪：只找 2024–2026 新論文）｜ 關鍵字：neural supersampling 2025 SIGGRAPH frame generation、differentiable DSP game sound effects 2025、neural room acoustics games real-time 2025、phase manifold FFT character animation 2026、differentiable feedback delay network RIR、ADAC audio compiler

## 重點整理

- 遊戲畫面：AI 超解析度與補幀正在從桌機顯卡轉向手機。2025 年底的 ACM TOG 論文同時做到抗鋸齒超解析度與補幀，並在手機 GPU 上即時執行 [1][2]；Arm 也在 2025 年推出手機用的神經超取樣 [3]。
- 遊戲空間音效：新做法不再用神經網路直接生出整段脈衝響應，而是讓 AI 去調傳統 DSP 殘響器（回饋延遲網路 FDN）的參數，運算量只有長摺積的一小部分 [4]。2026 年的 ADAC 進一步把這類可微分 DSP 模型自動轉成可即時執行的 FAUST 程式碼 [5]（推論：AI 負責調參數，DSP 負責即時跑，是目前的趨勢）。
- 遊戲音效合成：DDSP-SFX 把 DDSP 用在音效上，讓使用者能控制音色 [6]。
- 角色動畫：DeepPhase 的 FFT 相位方法在 2026 年持續被延伸。FunPhase（ICML 2026）用可微分 FFT 層取出振幅、頻率，重建誤差比以往的相位方法至少低 45% [7]；另一篇用相位條件擴散模型做動作變形 [8]。
- XR／遊戲中的即時空間音效：Samosa 依場景動態產生 RIR，再和音訊做摺積；作者指出神經聲場模型太耗運算，難以在裝置上即時執行 [9]。

## 參考資料（2024–2026 新論文）

| # | 標題 | 來源 | 日期 | 類型 | 立場 | 摘要 |
|---|---|---|---|---|---|---|
| 1 | [Lightweight, Edge-Aware, and Temporally Consistent Supersampling for Mobile Real-Time Rendering](https://api.openalex.org/works/doi:10.1145%2F3763348) | Sipeng Yang, Lingqi Yan, Xiaogang Jin 等（ACM TOG 44(6)，SIGGRAPH Asia 2025） | 2025-12 | 研究 | 中立陳述 | 手機用的輕量超取樣框架。邊緣區域用像素內物件覆蓋率估計重建抗鋸齒像素，非邊緣區域用梯度引導，並做時間方向的取樣累積；補幀則融合估計的光流與渲染的運動向量。畫質與時間平滑度都優於基準方法，且能在手機 GPU 即時執行。 |
| 2 | [Mob-FGSR: Frame Generation and Super Resolution for Mobile Real-Time Rendering](https://sites.cs.ucsb.edu/~lingqi/publications/paper_sig24mobfgsr.pdf) | Yang 等（SIGGRAPH 2024） | 2024 | 研究 | 中立陳述 | 在手機上同時做補幀與超解析度，是 [1] 的前一篇。從 540p 做超解析度在手機硬體上約 1.8 ms。 |
| 3 | [How Arm Neural Super Sampling works](https://developer.arm.com/community/arm-community-blogs/b/mobile-graphics-and-gaming-blog/posts/how-arm-neural-super-sampling-works) | Arm 開發者部落格 | 2025-08（SIGGRAPH 2025 發表） | 官方 | 中立陳述 | Arm 推出的手機神經超取樣功能，是產品不是論文，可當「實際應用」的例子。 |
| 4 | [Room Impulse Response Synthesis via Differentiable Feedback Delay Networks for Efficient Spatial Audio Rendering](https://arxiv.org/html/2510.00238v1) | arXiv 2510.00238 | 2025-10 | 研究 | 中立陳述 | 用可微分程式直接最佳化回饋延遲網路（FDN）的參數，讓它符合清晰度（clarity）、明晰度（definition）等聲學與心理聲學指標。音質接近用長雙耳 RIR 做摺積，運算量卻只有一小部分，且聽者與音源移動時可即時改變房間響應。 |
| 5 | [Compiling Differentiable Audio Graphs to Real-Time DSP](https://arxiv.org/pdf/2606.21277) | Facundo Franchino（DAFx 2026，Cambridge；DAFx 頁面另列 Sebastian J. Schlecht） | 2026 | 研究 | 中立陳述 | 提出 ADAC 編譯器，把 PyTorch 中的可微分音訊模型轉成 JSON 中介表示，再轉為 FAUST DSP 程式碼，可輸出成外掛、網頁、嵌入式板子或 FPGA。範例以 FDN 殘響為主：大型殘響器約 90 倍即時速度，64 條延遲線版本約 14 倍。 |
| 6 | [DDSP-SFX: Acoustically-Guided Sound Effects Generation with Differentiable Digital Signal Processing](https://www.dafx.de/paper-archive/2024/papers/DAFx24_paper_51.pdf) | DAFx 2024 | 2024 | 研究 | 中立陳述 | 以 DDSP 架構合成高品質音效，並讓使用者控制音色。相關博士論文（2025）指出可微分 DSP 適合樂器、互動遊戲音效等即時應用。 |
| 7 | [FunPhase: A Periodic Functional Autoencoder for Motion Generation via Phase Manifolds](https://arxiv.org/html/2512.09423) | ICML 2026 poster（arXiv 2512.09423） | 2025-12（arXiv）／2026（ICML） | 研究 | 中立陳述 | 延伸 DeepPhase：用可微分實數 FFT 層取出振幅、頻率、偏移，相位由學習的回歸器預測。重建誤差比以往的相位方法至少低 45%，生成品質與最佳方法相當。 |
| 8 | [Deep Motion Warping via Phase-Conditioned Diffusion Autoencoder](https://dl.acm.org/doi/10.1145/3799902.3811144) | ACM | 2026-07-19 | 研究 | 中立陳述 | 以 DeepPhase 為基礎，用可微分 FFT 層加線性層從潛在特徵取出振幅、頻率、偏移、相位，再用擴散模型做動作變形。 |
| 9 | [Enhancing XR Auditory Realism via Scene-Aware Multimodal Acoustic Rendering](https://arxiv.org/html/2511.11930) | arXiv 2511.11930（Samosa） | 2025-11 | 研究 | 反對（對純神經聲場） | 依 XR 裝置感知到的場景動態產生 RIR，再和輸入音訊摺積，達到即時空間音效。作者指出神經聲場模型雖逼真，但運算量大，無法在裝置上即時執行。 |
| 10 | [Frozen History: When Temporal Losses Stop Accumulation in Learned Real-Time Supersampling](https://arxiv.org/pdf/2610.15752) | Hao Yu, Guoying Zhao（arXiv 2610.15752） | 2026-10 | 研究 | 反對（對現有訓練方式） | 探討學習式即時超取樣中，時間方向的 loss 可能讓網路「凍結歷史畫格」而停止累積新取樣。只看到圖說片段，結論待讀原文確認。 |

## 補充說明

- **[1][2]** 都有 Lingqi Yan（UCSB）參與，和第一輪的 ExtraNet 同一研究脈絡，可以串成「桌機 → 手機」的故事。
- **[4][5]** FDN 是 DSP 課本裡的經典人工殘響結構（延遲線 + 回饋矩陣），這兩篇最能講出「AI 幫 DSP 調參數」的主軸，計算案例也好做（例如 2 條延遲線的簡化 FDN）。
- **[7]** 讀過原文後的更正：作者是 Pegoraro、Atherton、Roy、Khani、Rampini（Autodesk Research、ISTA），arXiv v2 日期為 2026-07，論文本身沒寫會議名稱。摘要說「每項至少改善 45%」，但用表 1 計算，Dog 資料集的旋轉誤差只降約 37%、ACL 約 40%；位置誤差 144 → 61.4 cm（約 −57%）。FFT 層的公式沒有寫在 FunPhase 裡，要看 DeepPhase 的公式 (2)～(5)。簡報放在 `output/funphase-fft/`。
- **[7][8]** 的 FFT 層概念相同：把一段動作曲線當成訊號，用 FFT 取出主頻率與振幅。
- 第一輪找到的經典論文（Neural Supersampling 2020、DeepPhase 2022、NoiseBandNet 2023、MESH2IR 2022 等）可當「由來」那一頁的背景。

## 經典基礎論文（第一輪，背景用）

| # | 標題 | 來源 | 日期 | 類型 | 立場 | 摘要 |
|---|---|---|---|---|---|---|
| 11 | [Introducing neural supersampling for real-time rendering](https://research.facebook.com/blog/2020/7/introducing-neural-supersampling-for-real-time-rendering/) | Facebook Reality Labs（ACM TOG 39(4)，SIGGRAPH 2020） | 2020-07 | 研究 | 中立陳述 | 用前後畫格的顏色、深度、運動向量做 16 倍超取樣，960×540 即時放大到 4K。 |
| 12 | [DeepPhase: Periodic Autoencoders for Learning Motion Phase Manifolds](https://i.cs.hku.hk/~taku/deepphase.pdf) | Starke, Mason, Komura（ACM TOG，SIGGRAPH 2022） | 2022 | 研究 | 中立陳述 | 週期自編碼器，以 FFT 層取出動作的振幅、頻率、相位，是 [7][8] 的基礎。 |
| 13 | [NoiseBandNet](https://arxiv.org/pdf/2307.08007) | Barahona-Ríos, Collins（arXiv 2307.08007） | 2023-07 | 研究 | 中立陳述 | 白雜訊通過濾波器組合成腳步聲、雷聲等音效，10 項評估中 9 項勝過 DDSP 濾波雜訊合成器。 |
| 14 | [Mezza 等：Differentiable FDN with learnable delay lines](https://asmp-eurasipjournals.springeropen.com/articles/10.1186/s13636-024-00371-5) | EURASIP JASMP | 2024 | 研究 | 中立陳述 | 可微分 FDN 的前身：延遲線長度也用反向傳播最佳化，loss 結合能量衰減曲線與回聲密度。 |

## 不同觀點

- **支持「AI 讓遊戲 DSP 更省更好」**：手機也能跑 AI 超取樣與補幀 [1][2][3]；AI 調好的 FDN 只需摺積的一小部分運算 [4]；FFT 相位方法讓動作誤差大幅下降 [7]。
- **限制與批評**：純神經聲場太耗運算，難以在裝置上即時執行 [9]；學習式超取樣的時間 loss 可能讓歷史畫格「凍結」[10]。

## 資料缺口

- [4] 的作者與正式發表處、[10] 的主要結論，尚未讀原文確認。
- [6] 的作者名單未確認。
- 各方法在同一台裝置上的速度比較，目前沒有統一資料。
