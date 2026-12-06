---
title: GUI インストーラー
description: Calamares と GUI ライブ ISO の更新ログ
ai_translated: true
sidebar:
  order: 1
---
26.06
----

**新機能**

* **パッケージ**
  * Python のパフォーマンス向上のため、拡張 PGO を使用するように
  * 汎用 x86 の分岐予測ミス調整のための [GCC パッチ](https://www.phoronix.com/news/GCC-x86-Generic-Mispredict)を追加、最新の Intel/AMD CPU における分岐予測ミスコストの算出方法を改善
  * コア数の多い CPU で OpenBLAS を使用する際に Phoronix Benchmarks で見つかったリグレッションを修正
  * `proton-cachyos` を `proton-cachyos-native` にリネーム
* **pacman:** スクリプトレットおよびフックに[ネットワーク分離機能](https://github.com/CachyOS/pacman/commit/4056cd687f6379e61e7decb9b66e9b57cb3949a9)を追加
* **インストーラー**
  * デスクトップ環境の選択画面に CachyOS Hyprland Noctalia とプレビュー動画を追加
  * 標準アプリから `paru` を削除 (かわりに GUI や CLI を問わず [Shelly](/ja/configuration/post_install_setup/#システムの更新) の使用をおすすめします)
  * MangoWM 用のディスプレイマネージャーとして SDDM を追加
  * GNOME システムモニターを Resources に置き換え
  * オーディオパッケージグループに `realtime-privileges` を追加
  * ライブセッションにおけるキーボードレイアウトとバリアントの検出を改善
* **CachyOS-Welcome**
  * `blocky` 経由の DNS over QUIC (DoQ) に対応
  * 専用のトラブルシューティングページを追加
  * Ptyxis ターミナルに対応
  * アゼルバイジャン語とギリシャ語に対応
  * README と「貢献する」ページがフランス語に対応
  * イタリア語、ドイツ語、フランス語、日本語、ブルガリア語の翻訳を更新
* **chwd**
  * トルコ語に対応
  * ハンドヘルド用パッケージリストから `cachyos-handheld` を削除
  * 互換性のないドライバブランチが必要なマルチ GPU 環境 (異なる世代の NVIDIA GPU が混在する場合など) でのドライバ競合を、最適な共通ドライバをインストールして解決し、失敗したときはプライマリ GPU へフォールバックするように
  * 仮想マシン用に 32-bit Vulkan ドライバを追加
* **cachyos-settings:** ユーザーサービスに15秒の起動タイムアウトと10秒のシャットダウンタイムアウトを適用し、90秒のシャットダウン遅延を防止するように

**修正**

* **インストーラー**
  * キーボードレイアウトの順序と `locale1` 設定の処理を修正
  * インストール先システムへの正しい pacman 設定のコピーを修正
  * インストール後に残っていた `/etc/calamares` ディレクトリを削除
  * Calamares のクリーンアップ処理を、全インストールスクリプトの実行後に行うように
  * 冗長な Limine のポストインストール手順を削除
* **CachyOS-Welcome**
  * `cachyos-pi` がインストールされていない状態で「アプリのインストール」を選択した際のクラッシュを防止、利用できない場合はボタンを非表示に
  * 保存された設定ファイルの読み込みまたは解析に失敗した際のクラッシュを修正、失敗時には設定をデフォルトにリセットするように
  * チューニングの検出処理 (`graphical-session.target.wants` を含む) と polkit 経由でのユーザーサービス系チューニングの一括無効化機能を修正
* **chwd**
  * 仮想マシンのベンダー ID を修正
  * 不要な `fprintd` サービスの有効化処理を削除
  * Mesa の削除ガードを修正

26.04
----

**新機能**

* **インストーラー**
  * GUI パッケージマネージャーを Octopi から Shelly に変更
  * インストール直後に初期状態への復元ポイントとなるスナップショットを作成し、恒久的に保存されるように
  * GRUB の `os-prober` をデフォルトで有効化
  * デスクトップ環境の MangoWM にドットファイルつきで対応
  * UKUI デスクトップへの対応を終了
  * AMD GPU において、Plymouth テーマが外部モニターを接続したノート PC で正しく表示されない問題があったため別のテーマに変更
  * GNOME のパッケージ一覧の内容を整理・更新
  * `MangoWM` と `DMS` シェルをインストールするオプションを追加
* **CachyOS-Welcome**
  * `blocky` 経由の DNS-over-HTTPS (DoH) に対応
  * カスタム DNS サーバーへの対応と、DHCP の自動検出表示およびリセット機能を追加
  * DNS サーバーにメタデータ (地域、ホームページ、フィルタリング) を表示し、個別のレイテンシテストに対応
  * VRAM 管理を切り替える `dmemcg-booster` を追加 (KDE では `plasma-foreground-booster` もインストール)
  * アクセシビリティ向けに完全なキーボードナビゲーションへ対応
  * PNG のソーシャルアイコンを鮮明で HiDPI 対応の SVG に置き換え
  * ターミナルヘルパーに `wezterm` を追加
* **chwd**
  * ネイティブな USB デバイス検出 (libusb/sysfs 経由) とシャーシ種別の検出を追加
  * 指紋認証 (`fprint`) と sudo の統合に対応
  * `intel-lpmd` 対応のため CPU ファミリー/モデル検出を追加
  * **ハンドヘルド:** Xbox ROG Ally の正確なパターンを追加
  * **ネットワーク:** Marvell AVASTAR 88W8897 Wi-Fi プロファイル (Surface Pro 4) を追加
  * NVIDIA プロファイルをノート PC とデスクトップ環境向けに分割
  * 仮想マシン用プロファイルを分割して更新
* **cachyos-settings:** デフォルトの NVMe I/O スケジューラを `none` から `kyber` へ変更

**修正**

* **インストーラー**
  * パーティション方式をデバッグログに出力するように
  * 既存のブートパーティションを再利用する際、古いマイクロコードパッケージを削除するように
* **CachyOS-Welcome**
  * ping に失敗しても接続確認が誤って true を返す問題を修正
  * ダークテーマで外部リンクアイコンが見えるように修正
  * ウェルカムアプリが同時に複数起動しないように修正
  * `StartupWMClass` を追加し、`.desktop` ウィンドウのマッチングを改善
* **chwd**
  * NVIDIA ドライバの競合を修正するため、非ポータブルデスクトップ環境で `kms` フックを `mkinitcpio.conf` から削除
  * NVIDIA プロファイルにおけるインストール済みカーネルの検索精度を向上
  * NVIDIA 470xx プロファイルから強制的な Xorg セッションを削除 (`plasma-login-manager` との互換性を修正)
  * 仮想マシン用プロファイルから古い GDM の `WaylandEnable=false` を削除
  * ハンドヘルドの誤検出 (特定の MSI ノート PC が MSI Claw として検出される場合など) を修正
* **cachyos-settings**
  * NVIDIA 595 ドライバにおける問題のため、`S01x` 電源管理を廃止
  * NVIDIA ドライバの VR 関連の問題のため、`AggressiveVblank` を無効化

26.03
----

**機能**

* **インストーラー**
  * デスクトップ環境の選択画面で、デスクトップの見た目を GIF / WebP 動画で確認できるように (Plasma, GNOME, Niri, COSMIC で対応)
  * 画像サイズ削減のため、デスクトップ環境の選択画面で JPEG XL に対応
  * GNOME および KDE 環境をインストールする際、デフォルトで Cachy-Update を有効化するように
  * マイクロコードのインストールロジックを改善し、ハードウェアを識別して適切なマイクロコードのみをインストールするよう変更
  * EFI パーティションが小さすぎる際のエラーメッセージを改善
  * デスクトップ環境の一覧を、セットアップの難易度順に並び替え (上から順にかんたん -> WM など上級者向け)
* **CachyOS-Welcome**
  * かんたんに Windows Docker 仮想マシンを構築できる "Winboat" をインストール・有効化するボタンを追加
  * DNS の選択肢に FFMUC DNS サーバーを追加
  * ウクライナ語の翻訳を追加
* **chwd:** NVIDIA dGPU 構成において initramfs のサイズを大幅に削減
* **linux-cachyos:** `0001-cachyos-base-all.patch` を生成する代わりに、リリースごとに Linux リポジトリ内で CachyOS のパッチ済みカーネルを生成するよう変更
* **cachyos-rate-mirrors:** 中国およびロシアのユーザー向けに、ミラーの評価前に適切なチェックを行うよう改善
* **cachyos-settings:** タイムゾーンに基づいてワイヤレスの規制区域を自動設定する機能を追加
* **ウェブサイト:** ウェブサイトのデザインをよりモダンに刷新・改善
* **GitHub:** バグレポートの品質向上とユーザーへのヘルプを目的として、重要な GitHub リポジトリに Issue テンプレートを追加
* **ミラー:** ロシア (jura12, cachy-arch.ru)、スウェーデン (Zyner)、カナダ (All Things Linux) に新しいミラーを追加

**修正**

* **インストーラー**
  * bcachefs-dkms が必要となるため、ファイルシステム選択から bcachefs を削除
  * 特定のデバイスで LUKS2 を使用した際の暗号化を修正
  * ディスプレイマネージャー "ly" の有効化に関する問題を修正
* **cachyos-settings:** `cachyos-bugreport.sh` が IP アドレス、ユーザー名、ホスト名、MAC アドレスを伏せ字にするように
* **chwd**
  * 汎用的なハンドヘルドプロファイルの追加と、ハンドヘルド用 GPU 対応の改善
  * Lenovo 製ハンドヘルドデバイスで fwupd を有効化


**ハンドヘルド版の変更履歴**

* **gamescope-session:** gamescope-session-plus を、Valve の gamescope-session からフォークした gamescope-session-cachyos へ置き換え
  * Steam Deck および Lenovo Legion Go デバイスのファームウェアアップデートに対応
* **plasma-login-manager:** ログインマネージャーを SDDM から plasma-login-manager へ置き換え
* **ブートローダー:** Limine を自動スナップショット付きのデフォルトとして選択するように変更、systemd-boot も引き続き選択可能
* **インストーラー:** Handheld 版 Calamares とデスクトップ版 Calamares を統合
* **ISO:** ISO が X11 に代わり Wayland を使用するように変更

26.01
----

**新機能**

* **インストーラー**
  * ブートローダーの選択機能を Calamares へ移行し、管理を単一パッケージに統合
  * ダウンロードサイズ削減のため、ベースシステムのインストール**前**にアーキテクチャ検出を実行するように
  * GRUB の暗号化に LUKS2 を使用するように
  * パッケージの二重インストールを防ぐため、pacman に --needed を渡すように
  * NVMe 上の Btrfs で単一レベルの圧縮を使用するように
  * Wayland デスクトップ環境から Xorg の依存パッケージを削除
* **ISO**
  * ISO 環境のログインマネージャーを `plasma-login-manager` に切り替え
  * ISO に Stable カーネルと LTS カーネルの両方を同梱 (デフォルトでは Stable カーネルを選択)
  * ISO セッションを X11 から Wayland に切り替え
* **Netinstall**
  * Plasma インストール時のログインマネージャーを SDDM から `plasma-login-manager` に変更
  * Niri で `noctalia-shell` を採用し、ドットファイルを更新
  * GNOME のインストール処理を整理
* **スライド:** Calamares スライドの誤字を修正し、Wiki を紹介する新しいスライドを追加
* **ミラー:** ミラーステータスページ (<https://packages.cachyos.org/mirrors>) に CachyOS ミラーの同期状態が表示されるように
* **cachyos-settings:** NVIDIA モジュールで `EnableAggressiveVblank` を有効化 (割り込みトップハーフでの処理時間を短縮し、ディスプレイ割り込みの遅延を低減)
* **chwd**
  * NVIDIA Kepler 世代カード向けに Nouveau で VA-API を利用できるよう、`nouveau-fw` をインストールするように
  * 複数の新しい AMD GPU に AI-SDK 対応を追加
  * HHD を `steamos-manager` と `inputplumber` に置き換え
* **Proton-CachyOS**
  * FSR4 MLFG (機械学習フレーム生成) に対応 (`PROTON_FSR4_[RDNA3_]UPGRADE` の使用時に自動で有効化)
  * `d7vk` モジュールに対応 (`PROTON_DXVK_DDRAW=1` で有効化可能)
  * DualSense ハプティックフィードバックのパッチを取り込み
  * Wine から特定のドメインへの接続を防ぐ `WINE_BLOCK_HOSTS` を追加
  * NVIDIA dGPU 上で `winewayland` を使用する際、`ENABLE_HDR_WSI=1` を自動で有効化するように
  * `winewayland.drv` 使用時のキーボードレイアウトの問題を修正
  * 1% Low FPS の低下を引き起こしていた長年のパッチを削除
  * DLSS プリセット選択と `libxess_dx11.dll` のリダイレクトをより適切に処理するよう `protonfixes` にパッチを適用
  * "gaming-meta" のデフォルトとして proton-cachyos-slr を使用するように (ネイティブ版も引き続きサポート)


**修正**

* **Limine:** `limine-snapper-sync` の高い容量要件に対応するため、ブートパーティションのサイズを4192MB に拡大
* **インストーラー**
  * 「共存してインストール」または「パーティションを置換」オプションを使用する際、EFI パーティションの容量が不足している場合は先へ進めないように
  * デスクトップ環境をえらんで次の画面へ進んだあと、前の画面に戻って別のデスクトップ環境をえらぶと両方が選択された状態になる問題を修正
* **chwd:** デュアル GPU 環境で問題を引き起こしていた、`libva-nvidia-driver` を強制する環境変数を削除
* **cachyos-hello:** cachy-update が有効になっているにもかかわらず、無効として表示される問題を修正
* **コントローラー:** 入力ルールを最新に更新したことにより、複数のコントローラー入力に関する問題を修正
* **Framework 16 (Zen5):** Calamares への入力時にセッションがフリーズする問題を修正

25.11
----

**新機能**

* **ISO/インストーラー:** アクセシビリティ向上のため Orca と espeak-ng を追加
* **initcpiocfg:** 対応する構成で systemd フックを有効化
* **Netinstall:** Hyprland のドットファイルを削除
* **pacstrap:** ファイルシステムに `bcachefs` を選択した場合、`bcachefs-dkms` をインストールするように
* **Calamares:** plasma-login-manager と cosmic-greeter に対応
* **Cosmic:** ログインマネージャーを SDDM から cosmic-greeter に切り替え
* **フォント:** アジア圏ユーザー向けのフォントを改善
* **chwd**
  * 対応 GPU に `intel-media-sdk` と `vpl-gpu-rt` をインストールするように
  * Fermi 世代 GPU で Nouveau NvBoost を有効化
  * 390xx レガシー NVIDIA ドライバのサポートを終了
  * Xbox ROG Ally / X に対応
* **cachyos-hello**
  * 内蔵のパッケージインストーラーを削除し、かわりに CachyOS パッケージインストーラーを開くように
  * GUI 機能向けの CLI インターフェースを追加
  * ISO バージョン確認に関する各種修正
* **cachyos-settings:** zram-generator で圧縮できないページへの圧縮を無効化
* **Proton-CachyOS**
  * 代替 DXVK として `dxvk-gplasync` を追加 (`PROTON_DXVK_GPLASYNC=1` で有効化可能)
  * `PROTON_FSR4_UPGRADE` 使用時に `DISABLE_LAYER_MESA_ANTI_LAG` を追加
  * 複数の **Wayland 関連の修正** (フルスクリーン時のずれ、デッドキー、DPI の挙動、映像出力の調整) と `winewayland.drv` の改善を取り込み
  * **ゲームごとのシェーダーキャッシュ**を導入・調整し、キャッシュサイズも拡大 (特に NVIDIA 環境向け)
  * FSR3 および XeSS アップスケーラーのアップグレード機能を追加

**修正**

* **Limine**
  * 不具合のある UEFI 環境でエントリを登録せずに Limine をインストールする際の不具合を修正
  * `btrfs-overlayfs` フックの systemd 版を使用するように
* **Calamares:** XFS のマウント設定から `attr2` オプションを削除
* **chwd:** T2 チップの USB イーサネットインターフェースを無効化

25.08
----

**新機能**

* **サービス:** Arch Linux 公式サイトと同等のパッケージ検索サイト **packages.cachyos.org** を公開 (CachyOS パッケージを除外するオプション付き)
* **カーネル:** インストール後、予備およびバックアップ用のカーネルとして **linux-cachyos-lts** も追加インストールされるように (通常利用には引き続き Stable カーネルをおすすめします)
* **ISO:** Stable カーネルで継続していた問題への対策として、ライブ ISO のカーネルを Stable から LTS に切り替え、起動の信頼性を向上
* **デスクトップ:** 事前設定済みのドットファイル付きで **Niri** をデスクトップ環境の選択肢に追加
* **NVIDIA:** 最新の低消費電力スタンバイを利用できるよう、対応ハードウェアで **S0ix** スリープを有効化
* **GRUB:** ルートファイルシステムが **Btrfs** の場合、起動可能なスナップショットが自動で有効化・設定されるように
* **チューニング:** ウェルカムアプリのチューニングページに **Cachy-Update** を統合 (タイマーとシステムトレイのインジケーターを追加し、更新通知とワンクリック更新に対応)
* **Proton-CachyOS**
    - FSR4 ダウンローダーと同様に、DLSS DLL (バージョン **310.3.0**) のダウンローダーを追加。環境変数 `PROTON_DLSS_UPGRADE=1` で有効化できます
    - DLSS HUD を有効化する環境変数 `PROTON_DLSS_INDICATOR=1` を追加
    - DLSS ダウンローダーと同様に、XeSS DLL (バージョン **2.1.0**) のダウンローダーを追加。環境変数 `PROTON_XESS_UPGRADE=1` で有効化できます
    - RDNA3 GPU 向けの `PROTON_FSR4_RDNA3_UPGRADE` を追加。`PROTON_FSR4_UPGRADE` と同じ動作に加え、ほかの必要な変数もあわせて設定します
    - Proton に不足していた NVIDIA ライブラリのより完全な実装を追加。これまで無効化されていたゲームでも PhysX などのオプションを有効にできるようになります。`PROTON_NVIDIA_NVCUDA`、`PROTON_NVIDIA_NVENC`、`PROTON_NVIDIA_NVML`、`PROTON_NVIDIA_NVOPTIX` で個別に有効化することもできます
    - ゲームごとのシェーダーキャッシュを追加。(デフォルトで有効、`PROTON_LOCAL_SHADER_CACHE=0` で無効化可能) シェーダー事前キャッシュ有効時と同様に、各ゲームの `<steamlibrary>/shadercache/<appid>` 配下へ保存されます。キャッシュの再構築時にスタッタリングは発生しますが、キャッシュ容量の上限によって保存済みシェーダーが破棄されることはありません
    - Vulkan 1.3 に十分対応していない古い GPU 向けに、代替 DXVK として [dxvk-sarek](https://github.com/pythonlover02/DXVK-Sarek) を追加。`async` ブランチを使用しているため、アンチチートを採用したゲームやマルチプレイヤーゲーム全般では絶対に使用しないでください。(自己責任での利用となります) `PROTON_DXVK_SAREK=1` で有効化できます
    - FSR 3.1 の DLL を新しいバージョンへアップグレードする `PROTON_FSR3_UPGRADE` を追加

**修正**

* **Limine**
    - MBR 環境でブート先に **/boot** マウントポイントを選択した際、`limine bios-install /dev/sdaX` がエラーになる問題を修正
    - MBR 環境でブートローダーの配置先を明示的に選択しなかった際、`bootLoader` パスが未初期化のままになりインストールに失敗する問題を修正
    - ブートパーティションに **bios-grub** フラグを設定すると「Stage 3 file not found」エラーの原因になり得る旨の警告を追加
    - BIOS 環境でのインストール時に Windows とのデュアルブートがそのまま動作するよう修正
    - **GNOME (GDM)** 環境で Btrfs スナップショットからの起動に失敗する問題を修正
* **Launch Installer:** **cachyos.org** への ping が失敗した場合に備え、オンライン確認用のフォールバック IP を追加

25.07
----

**新機能**

- **シェル:** インストール時にユーザーシェルを fish、zsh、bash からえらべるように (デフォルトは引き続き fish)
- **chwd:** レガシー NVIDIA ドライバ向けに plasma-x11 をインストールするように
- **Netinstall:** KDE Plasma と GNOME に fwupd を追加
- **mesa-git:** AMD Anti-Lag に対応
- **firefox:** user.js プロファイルを改善した代替 Firefox "firefox-pure" を導入。また Firefox に追加インストールできる "cachyos-firefox-settings" も追加
- **Proton-CachyOS**
  - 上流の wine-wayland コミットを取り込み
  - 最新の FSR4 DLL を自動ダウンロードして置き換え、FSR 3.1 対応ゲームを自動でアップグレードする環境変数 "PROTON_FSR4_UPGRADE" を追加
  - Wine 10.0 以降にリリースされた上流 Wine の Wayland 関連パッチを多数追加
  - アンチチートとの統合を改善するパッチを追加 (NelloKudo 氏に感謝)
  - vkd3d-proton および Wine 向けに AMD Anti-Lag 2 のパッチを追加
  - umu-protonfixes を最新コミットに更新

**修正**

- **キーリング:** 問題を防ぐためキーリングのインストール処理を改善し、複数回リトライするように
- **systemd-oomd:** le9 との併用時に不具合がありアプリケーションを過度に早く終了させていたため、systemd-oomd を無効化

**ハンドヘルド版の変更履歴**

- **handheld-settings:** SteamOS のチューニングを複数取り込み
- **pipewire:** 最小クオンタムを256に設定
- **SteamDeck-OLED:** Steam Deck OLED 向けに galileo-mura をインストールするように
- **Lenovo Legion Go S:** Lenovo Legion Go S に対応

25.05
----

**新機能**

- **ISO:** ISO 起動時にシステムの NVIDIA GPU を自動検出し、適切なモジュール (nvidia-open、nvidia など) を読み込む機能を追加 (10xx シリーズ以前の GPU への対応を改善)
- **Plymouth:** 新しい Plymouth アニメーションを追加
  - 制作してくれた Eren ([https://github.com/erenyldz89](https://github.com/erenyldz89)) 氏に感謝します！
- **ブラウザ:** Cachy-Browser を非推奨とし、デフォルトのプリインストールブラウザを Firefox に変更。Firefox (および派生ブラウザ) へのプロファイル移行ガイドは [https://wiki.cachyos.org/support/faq/#migrating-your-profile-from-cachy-browser-to-firefox](https://wiki.cachyos.org/support/faq/#migrating-your-profile-from-cachy-browser-to-firefox) をご覧ください
- **netinstall:** KDE のインストールに kcalc、filelight、plymouth-kcm、kio-admin を追加
- **mkinitcpio:** フォールバック initramfs をデフォルトで無効化し、ディスク容量を大幅に節約
- **ミラー:** バングラデシュに10Gbps の新しいミラーを追加 (ホストしてくれた Limda 氏に感謝します！)
- **Proton**
  - **Proton CachyOS 9.0** のほぼすべてのパッチをリベース
  - Steam Linux Runtime ビルドで Wayland ドライバを有効化 (`PROTON_ENABLE_WAYLAND=1` で有効化可能。実現してくれた [GloriousEggroll](https://github.com/GloriousEggroll) 氏に感謝します)
  - Wine 10.0 以降にリリースされた上流 Wine の Wayland 関連パッチを多数追加
  - Wayland ドライバと Vulkan ゲームに関する各種不具合を修正 (尽力してくれた [Etaash-mathamsetty](https://github.com/Etaash-mathamsetty) 氏に感謝します)
  - FSR4 を有効化するための `amdxc64.dll` スタブ実装を追加 (`FSR4_UPGRADE=1` で FSR 3.1 対応ゲームを FSR4 にアップグレード可能。[Etaash-mathamsetty](https://github.com/Etaash-mathamsetty) 氏に改めて感謝します。手順: [https://github.com/Etaash-mathamsetty/wine-builds/releases/tag/fsr4](https://github.com/Etaash-mathamsetty/wine-builds/releases/tag/fsr4))
  - 有線の音声ベースハプティクス向けに、より完全なオーディオデバイス検出を行う DualSense 関連パッチを追加。この挙動に依存していた一部ゲームで機能が動作するようになります。(元のパッチを作成した [ClearlyClaire](https://github.com/ClearlyClaire) 氏と、**Proton CachyOS 9.0** から調査を続けてくれた [Exotic0015](https://github.com/Exotic0015) 氏に感謝します。上流: [https://gitlab.winehq.org/wine/wine/-/merge_requests/7238](https://gitlab.winehq.org/wine/wine/-/merge_requests/7238))
  - 動作していなかった Dragon Age Inquisition 用パッチを削除 (当面は同ゲームで **Proton CachyOS 9.0** をご使用ください)
- **GRUB:** 新しい GRUB テーマを追加 ([diegons490](https://github.com/diegons490/cachyos-grub-theme) 氏に感謝します)

**修正**

- **ミラー:** ロシアからのユーザーがインストールできなくなっていた問題を修正 (ロシアでブロックされ始めた CDN77 を使用しないことで緩和)
- **kde-settings:** タスクバーの Discover アイコンを無効化
- **ddcutil:** YouTube 動画の再生中に AMD GPU がフリーズする問題を修正するため、ddcutil 2.2.1 プレリリースを配信

**ハンドヘルド版の変更履歴**

- **os-branch:** ゲームモードで CachyOS Linux を使用していることが正しく表示されるように
- **オーディオ:** コンボルバープロファイルを更新
- **steamos-manager:** Steam Deck の GPU クロックと TDP 管理、BIOS/ドックの更新、ストレージデバイスのメンテナンス、外部ストレージのフォーマット、バッテリー充電上限の管理に使用
- **steamos-powerbuttond:** より快適なスリープ体験のため、標準の powerbuttond を置き換え
- **jupiter-hw-support:** 20250501に更新

25.04
----

**新機能**

- **occt:** ライブ環境でストレステストを行えるよう ISO に OCCT を追加
  - このアイデアを提案してくれた Marek 氏に感謝します！

**修正**

- **カーネル:** Asus 製ノート PC でのモジュールクラッシュを修正
- **limine:** Limine に mkinitcpio-limine-hook をインストールするようにし、ブートローダーエントリを自動作成するように

**ハンドヘルド版の変更履歴**

- **オーディオ:** ROG Ally X と Legion Go 用のオーディオプロファイルを追加
- **gamescope:** gamescope-plus を上流の gamescope に置き換え

25.03
----

**新機能**

- **ブートローダー:** Limine ブートローダーに対応
- **ブートローダー:** Limine ブートローダーでの自動スナップショットに対応
- **Samba:** Samba マウントをかんたんに設定できる "cachyos-samba-settings" パッケージを追加
- **NVIDIA:** クローズドソース NVIDIA モジュールで GSP ファームウェアを再度有効化
- **カーネル:** Asus Armoury ドライバに対応
- **セキュアブート:** 必要なファイルのみ署名するよう "sbctl-batch-sign" スクリプトを改善
- **udev:** NTFS パーティションのデフォルトドライバとして ntfs3 を使用する変更を差し戻し
  - 補足: NTFS3 カーネルドライバをデフォルトにしたところ一部ユーザーで問題が発生したため、元に戻しました
- **wine:** Wine と Wine-Staging で WoW64 および NTSync をデフォルト化
- **scx-manager:** sched-ext GUI マネージャーをカーネルマネージャーから分離し、独立したアプリケーションへ移行
- **ハードウェアサポート:** RDNA4、RTX 5070 Ti、RTX 5070 に対応
- **設定:** DLSS Swapper に対応 (最新の DLSS バージョンとプリセットを自動更新・適用するスクリプト)
- **パッケージ更新:** linux-cachyos 6.14.0, NVIDIA 570.133.07, Gnome 48, Plasma 6.3.3, mesa 25.0.2, linux-api-headers 6.14.0, linux-tools 6.14.0

**修正**

- **initcpiocfg:** mkinitcpio への "crc32c-intel" モジュール追加を削除 (非推奨となり、現在は "crc32c" モジュールがデフォルト)
- **chwd:** T2 MacBook で brcmfmac のオフロードを無効化
- **chwd:** ノート PC には NVIDIA 390.xx ドライバをインストールしないように

25.02
----

**新機能**

- **カーネル**
  - 利用可能なすべてのアーキテクチャで、デフォルトの **linux-cachyos** カーネルに Propeller 最適化を適用
    - **注記:** AutoFDO と組み合わせることで、処理や用途に応じて約10%のパフォーマンス向上が見込めます
- **NVIDIA:** Blackwell アーキテクチャに対応
- **ISO:** Blackwell に対応するため nvidia-open モジュールをデフォルトで使用 (Turing より古い世代の GPU をお使いの場合は、先頭またはフォールバックの起動オプションをえらんでください)
- **設定:** X11 セッションでタップクリックをデフォルトで有効化
- **udev:** NTFS パーティションのデフォルトドライバとして ntfs3 を使用するように
- **game-performance:** ゲーム実行中にスクリーンセーバーを無効化するように
- **kernel-manager (sched-ext):** サーバーモードに対応
- **カーネル:** AMD Preferred Core 機能に関する修正を追加
- **chwd:** RTD3 の回避策を再度追加
- **パッケージ更新:** linux-cachyos 6.13.0, NVIDIA 570.86.16, LLVM 19, glibc 2.41, mesa 24.3.4

**修正**

- **chwd:** Intel と NVIDIA のハイブリッドノート PC で、DaVinci Resolve から GPU を使用できない問題を修正
- **glibc:** CVE-2025-0395 の修正を追加
- **kernel-manager:** デフォルトの Arch カーネル向けにビルド済み NVIDIA モジュールが利用可能な場合、それをインストールするよう試行するように
- **kernel-manager:** モジュールが利用できない場合に値が上書きされないよう追加チェックを実装

**ハンドヘルド版の変更履歴**

- **hooks:** ネイティブコンパイルされた Proton を再び使用できるように
- **その他:** 各種アップデートおよび修正

24.12
----

**新機能**

- カーネル
  - 利用可能なすべてのアーキテクチャで、デフォルトの `linux-cachyos` カーネルに AutoFDO を適用
    - **注記:** 現時点の制限により、パフォーマンス向上はごくわずかです。プロファイルのマージには LLVM 19 が必要で、Propeller 最適化もこれに依存しています。Arch Linux での LLVM 19 採用に伴い、年内には LLVM 19 とより最適化されたプロファイルが利用できるようになる見込みです
- chwd: Rusticl が正しく設定されるように
- chwd: フック呼び出し時のエラーログを改善
- chwd: VAAPI ドライバの選択を修正
- cachyos-settings: Zink 経由でアプリケーションを実行しやすくするスクリプトを追加
- Sysctl 設定: 複数の設定を見直し・最適化
- カーネルマネージャー: `scx_loader` に対応し、ネイティブなスケジューラ切り替えを可能に
- インストーラー: Bluetooth サービスをデフォルトで有効化
- Netinstall
  - インストール対象パッケージに `wireless-regdb` を追加
    - 適切なチャネルを使用するよう接続を設定し、追加チャネルを解放することで通信速度の向上が期待できます
    - **注記:** デフォルトでは汎用地域が設定されています。最適なパフォーマンスを得るには、お住まいの地域に合わせて設定することをおすすめします
- **パッケージ更新:** NVIDIA 565.77, linux-cachyos 6.12.6, mesa 24.3.2, scx-scheds 1.0.8, zfs 2.2.7

**バグ修正**

- インストーラー: インストールログ出力時にデバッグ用の端末ウィンドウが開かないように
- パーティション管理
  - 適切な `umask` 設定により、十分な権限がない状態では `/boot` にアクセスできないように
- Launch Installer: インターネット接続確認の不具合を修正

**ハンドヘルド版の変更履歴**

- ハンドヘルド関連パッケージを更新
- 電源プロファイル処理の不具合を修正
- Wi-Fi 6 に対応

24.11
----

**新機能**

- thp-shrinker: ゼロ埋めページに対する max_ptes_none の値を80%に設定 (THP always 使用時、同等のパフォーマンスを維持したままメモリ使用量を削減)
- NVIDIA: ユーザーが手動でクローズドドライバへ切り替えた場合、GSP ファームウェアを自動で無効化するように
- chwd: NVIDIA: 最大の TDP を引き出せるよう、ノート PC で nvidia-powerd サービスを有効化
- proton-cachyos: DLSS フレーム生成が動作するように (将来的には上流の Proton でも動作する見込み)
- カーネル: AMD Cache Optimizer を適用 (デュアル X3D CCD 搭載 CPU のユーザーは、周波数優先コアとキャッシュ優先コアのどちらを優先するか切り替え可能に)
- カーネル: amd-pstate: Strix Point 向けの amd-pstate パフォーマンス修正をバックポート
- カーネル: AMD RDNA2 および RDNA3 GPU における TDP 関連の問題に対する上流の修正を追加
- カーネル: 5120x1440x240 構成のディスプレイ向けタイミング修正を追加
- カーネル: 実験的な AutoFDO 最適化カーネル "linux-cachyos-autofdo" をリポジトリに追加
- ISO: ハンドヘルド版を非対応デバイスでインストールしようとした場合に警告するチェックを追加
- ISO: 最新の ISO を使用しているか確認し、古い場合は警告を表示するチェックを追加

**バグ修正**

- refind: パーティショニングを3分割レイアウトから2分割レイアウトへ変更
- netinstall: Plasma インストールに kdeplasma-addons を追加
- calamares: スワップパーティションを含むパーティショニング時の不具合を修正

**ハンドヘルド版の変更履歴**

- ROG Ally X のサポートを改善

24.10
----

**新機能**

- パッケージ更新: linux-cachyos 6.11.1, mesa 24.2.4, scx-scheds 1.0.5, python 3.12.7

**バグ修正**

- sddm: Wayland セッションへのログイン不具合を修正するため新しい sddm を取り込み
- ISO: 一部環境でグラフィカルセッションの読み込みに失敗する問題を修正するため xf86-video-amdgpu を追加
- chwd: プロファイルの再インストールに関する不具合を修正

24.09
----

**新機能**

- パッケージ: LLVM、Clang、svt-av1、nodejs など多数のパッケージを PGO で最適化 (たとえば Clang コンパイラでは10%高速化)
- リポジトリ: 同期・更新頻度を高め、遅延をさらに短縮 (同期間隔を3時間ごとから1時間ごとへ短縮)
- リポジトリ: 2024年9月27日以降、-fpic 付きでコンパイルされるパッケージで -fno-semantic-interposition を自動有効化 (多くのパッケージでパフォーマンス向上が見込めます)
- zlib-ng: zlib の代替として採用
- sddm: KDE インストール環境で、sddm のコンポジターをデフォルトで Wayland に変更
- cachyos-settings: DNS キャッシュに役立つよう、NetworkManager のバックエンドに systemd-resolved を使用するように
- cachyos-settings: 一部環境での時刻同期の問題を防ぐため、timesync サーバーに time.google.com を使用するように
- gcc: znver5 チューニングの修正を追加
- gcc: Clear Linux のパッチとフラグを取り込み
- glibc: "evex" パッチおよび Clear Linux からのパッチを取り込み
- wiki: Wiki に多数の新規追加と書き直しを実施
- chwd: デバイス処理を簡素化
- chwd: すべてのプロファイルを PCI デバイス専用に設計
- chwd: ドライバのインストールを自動処理する --autoconfigure を追加
- パッケージ更新: linux-cachyos 6.11.0, mesa 24.2.3, Plasma 6.1.5, NVIDIA 560.35.03, calamares 3.3.10, Qt 6.7.3

**バグ修正**

- Launch-Installer: インストール開始前にハードウェアクロックを同期するよう修正
- calamares: インストール後にファイルシステムをアンマウントする際の不具合を修正
- キーリング: インストール開始前にキーリングをクリーンアップして再作成するようにし、まれに発生するキーリングの問題を修正
- sysctl: コアダンプを再度有効化
- chwd: 競合の可能性を防ぎ Spectacle などのソフトウェアとの互換性を向上させるため、PRIME プロファイルから `libva-nvidia-driver` を削除
- cachyos-settings: GNOME Wayland のクラッシュに対する回避策を追加
- cachyos-fish/zsh-config: Wayland 固有の特例設定を削除

**ハンドヘルド版の変更履歴**

- Ally/Ally X: HHD はカーネルドライバを正しく使用せず問題を引き起こすため、inputplumber に置き換え
- ハンドヘルド関連パッケージを更新

24.08
----

**新機能**

- chwd: 対応カードで NVIDIA のオープンモジュールをデフォルトで使用するように
- デスクトップ: インストールオプションに COSMIC デスクトップ環境を追加
- NVIDIA: 最新の560ベータドライバをデフォルト化。Firefox やほかのアプリケーションでのクラッシュを防ぐため egl-wayland にパッチを適用
- ミラー: CDN77 による世界規模キャッシュ付きオブジェクトストレージのスポンサー提供を受け、接続速度を大幅に向上
- ミラー: 同期の問題を避けるため CachyOS 独自の Arch Linux ミラーを開設し、フォールバックミラーとあわせてインストール時のデフォルトに設定
- セキュアブート: かんたんにセキュアブートを設定できるスクリプトとチュートリアルを Wiki に追加
- cachy-chroot: fstab 経由の自動マウントを追加し、chroot 操作を簡素化
- cachy-chroot: LUKS 暗号化に対応
- kernel-manager: sched-ext 設定で sched-ext のフラグを指定できる機能を追加
- kernel-manager: nvidia-open をビルドするオプションを導入
- kernel-manager: 設定ページで前回使用したオプションを記憶する機能を追加
- パッケージ更新: linux-cachyos 6.10.5, mesa 24.2.0, Plasma 6.1.4, NVIDIA 560.31.02

**バグ修正**

- chwd: デバイス名に基づく PRIME プロファイル検出を改善
- chwd: 一部環境で問題が発生したため RTD3 回避策を削除
- cachyos-rate-mirrors: ライブ ISO 上での実行時はミラーランキングを無効化
- cachy-chroot: 有効な fstype や UUID を持たないパーティション (Microsoft リカバリーパーティションなど) がある場合にクラッシュする問題を修正
- calamares: キーリングの初期化処理をリファクタリング
- kernel-manager: LTO カーネルおよびモジュール有効時にカスタム pkgbase をビルドする際の不具合を修正
- kernel-manager: パスワードプロンプトの遅延を修正
- ISO: 最新の GPU 向けに radeon.modeset=1 を amdgpu.modeset=1 に置き換え
- game-performance: プロファイルが利用できない場合に失敗しないよう修正

**ハンドヘルド版の変更履歴**

- デバイスサポート: Ally X に対応 (Luke Jones 氏に感謝)
- libei: libextest のかわりに libei サポートを実装
- packagekit: Discover 経由のシステム更新による問題を防ぐため、packagekit のインストールをブロック
- hook: 問題を防ぐため、ネイティブコンパイルされた Proton と競合する pacman フックを追加
- jupiter-fan-control、steamdeck-dsp、Steam Deck ファームウェアを更新

24.07
----

**新機能**

- リポジトリ: Zen 4 最適化リポジトリを導入 (Zen 4 および Zen 5 CPU 向け)
- ISO: Zen 4 / Zen 5 リポジトリ向けの自動アーキテクチャチェックを追加
- chwd: AMD GPU 向けの GC サポートを追加し、ROCm 公式対応 GPU の検出を支援
- chwd: 対応カードで libva-nvidia-driver を使用するように
- ksmctl: KSM を有効化・無効化するツールを導入 (ksmctl --enable)
- カーネル: "linux-cachyos" カーネル向けに、デバッグ用の未ストリップ vmlinux を含む "linux-cachyos-dbg" パッケージを用意
- カーネル: AMD CPB ブーストに対応し、"powersave" プロファイル設定時に AMD CPU のブーストを無効化するパッチを power-profiles-daemon に適用
- カーネル: AMD SoC での動画再生向け省電力パッチを追加
- kernel-manager: GUI から sched-ext スケジューラの管理および情報確認ができる機能を追加
- steam/proton: Steam の起動オプションに追加できる "game-performance" スクリプトを追加
- power-profiles: AMD P-State 対応 CPU で最低リニア周波数を高く設定し、遅延と 1% Low FPS を改善
- kwin: ティアリング対応のバックポートを追加 (動作確認済み。NVIDIA ではネイティブ Wayland アプリケーションのみで動作)
- netinstall: インストール可能なデスクトップ環境から Cutefish を削除
- ミラー: オーストリアおよび中国ミラーを追加 (中国ミラーは清華大学 TUNA によりホストされており、中国の多くのユーザーにとって大幅な改善が見込めます)
- パッケージ更新: linux-cachyos 6.9.9, mesa 24.1.3, NVIDIA 555.58.02, Plasma 6.1.2, LLVM 18.1.8

**バグ修正**

- ISO: copytoram の設定を yes から auto に変更
- ISO: ノート PC におけるライブ ISO のスリープ不具合を修正
- Launch Installer: chroot 内での archlinux-keyring 取得時の問題を防ぐため、インストール開始前に最新の archlinux-keyring をインストールするように
- ミラーランキング: インストール時は Tier 1 ミラーのみをランク付けするように
- pacman.conf: 使用されていない pacman リポジトリを削除
- cachy-chroot: .snapshot サブボリュームを表示しないように
- Calamares: ユーザーから不具合報告があったため "Preservefiles" モジュールを使用しないように

**ハンドヘルド版の変更履歴**

- スケーリング設定を変更できる設定ファイル '/home/$USER/.config/deckscale' を追加
- ゲームモード切り替えの安定性を向上
- Steam Deck 向けの Wi-Fi / Bluetooth ファームウェアを更新
- ゲームモード向けの自動マウント機能を実装
- Wine CPU トポロジ、HDR、バックライト向けの gamescope-session 調整を追加
- リフレッシュレート選択の不具合を修正
- jupiter-hw-support、steamdeck-dsp、jupiter-fan-control、gamescope-session-git を更新

24.06
----

**新機能**

- chwd: ハンドヘルド向けハードウェア検出を導入
- chwd: T2 MacBook に対応
- chwd: ネットワークドライバ検出を追加
- インストール: MacBook T2 に対応
- ISO: システムへの chroot を支援するスクリプト cachy-chroot を追加
- ISO: マイクロコードフックへ移行 (最新の Ventoy 1.0.98 が必要)
- ISO: オフラインインストールの提供終了に伴い、無効化する必要がなくなったため copytoram を有効化
- ファイルシステム: デフォルトの選択ファイルシステムを Btrfs に変更
- netinstall: firewalld のかわりに ufw を使用するように
- Calamares: ブランディングスライドを更新
- スライド: 最新の変更内容に合わせて更新
- パッケージ更新: linux-cachyos 6.9.3, mesa 24.1.1, xwayland 24.1, NVIDIA 555.52.04, Plasma 6.0.5

**バグ修正**

- Calamares: umount: emergency オプションを再度有効化
- Qtile: マルチメディアコントロールが正常に動作するよう修正
- NVIDIA: Wayland でスリープが正常に動作するために必要なサービスとオプションを有効化
- netinstall: インストール対象から b43-fwcutter を削除
- netinstall: hyprland-git を hyprland に置き換え
- netinstall: モジュール不足による問題を防ぐため、選択候補から linux-cachyos-lts を削除
- Calamares: Shellprocess: キーリングのインストール前にミラーランキングを実行するよう順序を変更

**実験的ハンドヘルド版リリースからの変更履歴**

- デフォルトテーマを KDE Vapor テーマ (SteamOS テーマ) に設定
- デフォルトファイルシステム: Btrfs
- デフォルトカーネル: linux-cachyos-deckify
- SDDM で Wayland を使用するように
- 低遅延化のため HHD の環境フラグを設定
- ゲームモード切り替えの挙動を改善するカーネル引数を追加
- ユーザー名を編集できるように
- 使用デバイスに応じて、ハードウェア検出により必要なパッケージが設定・インストールされるように
- Maliit キーボードでダークモードを使用するように
- 適切なスリープ動作のため Valve の Powerbuttond を採用
- Steam にショートカットを追加できるように
- LAVD スケジューラの最新改善を取り込むため scx-scheds を最新の git コミットへ更新
- cachyos-handheld に自動マウント機能を追加
- Steam Deck 上で CachyOS から Steam Deck BIOS をアップデートできるように

24.05
----

**新機能**

- ファイルシステム: ファイルシステムの選択肢に Bcachefs を導入
- pacstrap: Bcachefs が選択されたことを検出し、対応する bcachefs-tools をインストールする機能を追加
- CachyOS-AI-SDK: すぐに使える NVIDIA SDK 環境を構築できる新しいインストールオプションを導入
- CachyOS-Deckify: ハンドヘルド向けのバリアント (実験的) を公開。詳細は[こちら](https://discuss.cachyos.org/t/information-experimental-cachyos-deckify/203)をご覧ください
- Btrfs: 自動スナップショット用の Snapper に対応 (CachyOS Hello アプリ内からインストール可能)
- ISO: オフラインインストーラーを廃止
- パッケージ更新: Python 3.12, gcc 14.1.1, mesa 24.0.6, xwayland 24.1rc2, NVIDIA 550.78

**バグ修正**

- settings.conf: ハードウェア検出を netinstall の前に移動
- pacstrap: btrfs-assistant-git のかわりに btrfs-assistant を使用するように
- plymouth: ZFS と暗号化を併用する構成で plymouth フックを削除
- ISO: インストール中に画面ロックがかからないよう KDE 向けの各種設定ファイルを追加
- services-systemd: fstrim.timer を正しく有効化
- umount: ZFS インストール時の問題を防ぐため emergency を無効化
- shellprocess: オフラインインストールの残存ファイルを整理

24.04
----

**新機能**

- Plymouth: テーマ付きブートアニメーション用に Plymouth を採用
- ISO: Calamares でのキーボードレイアウト設定に問題があったため X11 へ戻す変更を実施
- rEFInd: 新しいパーティション構成を採用 (/boot と /boot/efi を分離)
- netinstall: KDE 環境に xwaylandvideobridge をデフォルトでインストールするように
- netinstall: ly のバグにより、複数のデスクトップ環境で ly のかわりに lightdm を使用するように
- systemd-boot: 前回選択したブートエントリを記憶できるよう systemd-boot に @saved を設定
- cachyos-keyring: cachyos-keyring パッケージをリファクタリングし、cachyos-trusted キーリングを用意
- ISO: ISO の mkinitcpio イメージに ZSTD 19 圧縮を使用
- パッケージ更新: xz 5.6.1-3, linux-cachyos 6.8.2, pacman 6.1.0-5, mesa 24.0.4, Plasma 6.0.3, nvidia 550.67, cachyos-settings 39-2

**バグ修正**

- 自動ログイン: sddm 併用時の自動ログインオプションを修正
- xz: パッチ適用済みの xz パッケージを配信
- libarchive: 悪意ある xz 関係者によるコミットの影響を緩和
- cachyos-settings: udev ルールで RAM 使用量が大幅に増加するため、watermark_scale_factor を125に設定しないように
- calamares: pacman-keyring: インストール先へキーリングを統合する処理をシンプルな方式へ変更

24.03.1
----

**新機能**

- netinstall: ユーザーの混乱を避けるため、netinstall の選択肢から追加カーネルを削除 (ほかのカスタムカーネルはカーネルマネージャーからインストールできます)
- カーネルマネージャー: NVIDIA モジュールを検出時に自動インストールするようにし、Qt 6 向けにリベース。LTO オプション使用時のカスタム名に関する不具合も修正
- パッケージインストーラー: Qt 6 向けにリベースし、pacman 6.1 に対応
- パッケージ更新: linux-cachyos 6.8.1, pacman 6.1, mesa 24.0.3, Plasma 6.0.2, llvm 17.0.6

**バグ修正**

- NVIDIA: NVIDIA グラフィックスでの問題を防ぐため、nvidia.drm.modeset の所有権をより早い段階で取得するよう nvidia モジュールにパッチを適用
- Refind: 問題を防ぐため LTS カーネルをインストールしないように
- shellprocess: liveuser ディレクトリを完全に削除するように

24.03
----

**新機能**

- ISO: Plasma 6 を ISO に搭載し、デフォルトで Wayland を使用するように (netinstall に関する混乱を避けるため GNOME ISO は廃止)
- Calamares: Qt 6 向けにリベース
- refind: LUKS2 暗号化を含め、F2FS および ZFS を選択肢に追加
- ミラー: 2つのグローバル CDN を用意 (Cloudflare R2 と DigitalOcean でホスト)
- mirrorlist: より高速に配信するため、オンラインインストーラーを CDN から直接取得するように
- initcpiocfg: マイクロコードを早期読み込みするため、新しい microcode フックを使用するように
- ブートローダー: ブートローダー側でマイクロコードを読み込まないように
- パッケージ更新: linux-cachyos 6.7.9, mesa 24.0.2, zfs-utils 2.2.3

**バグ修正**

- pacstrap: より整理されたインストール選択肢とするため、設定パッケージをインストールしないように
- shellprocess_pacman: ランク付けされた cachyos-v4-mirrorlist もインストール先へコピーするように

24.02
-----

**新機能**

- refind: より多くのファイルシステムと暗号化オプションに対応するため、レイアウトを /boot/efi から /boot へ変更
- ライブ ISO: ライブ ISO を整理・同期
- Launch Installer: オンラインインストールを推奨する案内を追加
- shell-configs: 端末起動時に fastfetch を無効化するオプションと、"update" エイリアスを追加
- netinstall: KDE に phonon-qt5-vlc を追加
- パッケージ更新: linux-cachyos 6.7.5, mesa 23.3.5, gcc 13.2.1-12, glibc 2.39, mesa 24.0.1, nvidia 550.54.14

24.01
-----

**新機能**

- x86-64-v4: インストール時の自動検出およびリポジトリ有効化に対応
- linux-cachyos: デフォルトカーネルに sched-ext スケジューラフレームワークを搭載
- xwayland: explicit sync パッチをデフォルトで適用
- パッケージ更新: linux-cachyos 6.7, mesa 23.3.3, gcc 13.2.1-8, xorg-xwayland 23.2.4

**バグ修正**

- chwd: Ada Lovelace 世代の NVIDIA カードで早期 KMS の問題を防ぐため、nvidia モジュールを initramfs に直接組み込むように

23.12
-----

**バグ修正**

- zfs: 互換性を確保するため、プールオプションに compatibility=grub を追加
- grub/xfs: 新しい XFS の bigtime デフォルトに対応するためのパッチを GRUB に追加
- netinstall: xdg-desktop-portal-hyprland-git のかわりに xdg-desktop-portal-hyprland を使用するように

23.11
-----

**新機能**

- nvidia: DKMS のかわりに nvidia モジュールを使用するように
- Calamares を上流と同期
- パッケージ更新: linux-cachyos 6.6.1, nvidia-utils 545.29.02, mesa 23.2.1, zfs-utils 2.2.0, mkinitcpio 37

**バグ修正**

- nvidia-hook: 新しいモジュールでインストール時の問題を防ぐため nvidia-hook を再追加
- netinstall: 最近の KF5 パッケージ構成の変更に伴いパッケージ名を変更
- netinstall: GNOME インストールに xdg-desktop-portal-gnome を追加

23.09
-----

**新機能**

- systemd-boot: デフォルトで LUKS2 を使用するように
- netinstall: CachyOS パッケージ用の専用カテゴリを追加
- Calamares を上流と同期
- パッケージ更新: linux-cachyos 6.5.3, nvidia-utils 535.104.05, mesa 23.2.7

**バグ修正**

- shellprocess_sdboot: インストール処理中にブートエントリを生成する際、"sudo" を使用しないように

23.08
-----

**新機能**

- Calamares を上流と同期
- パッケージ更新: linux-cachyos 6.4.10, nvidia-utils 535.98

**バグ修正**

- キーリングを更新し、正常に動作するよう修正

23.07
-----

**新機能**

- CachyOS-Settings に、使用状況に応じてネットワーク設定を自動調整する "bpftune" を追加
- CachyOS-Qtile-Settings: 使い勝手の改善、アイコンの品質向上など
- パッケージ更新: linux-cachyos 6.4.2, cachy-browser 115.0.1, mesa 23.1.3

**バグ修正**

- rate-mirrors の不具合を修正
- chwd (ハードウェア検出) に複数の修正を適用
- インストーラーにおけるハイブリッド構成向けプロプライエタリドライバのインストールを修正
- 主に仮想マシンなどの一部環境でまれに発生していた Calamares のフリーズを修正
- スライド: スライド6の誤字を修正

23.06
-----

**バグ修正**

- オフラインインストール: Calamares の不具合を修正

23.05
-----

**新機能**

- CachyOS の Git 移行後の構成をインストールに反映
- chwd (mhwd) に複数の修正を適用
- Pacman: アップデート前にユーザーへメッセージを表示できる機能を追加
- Calamares を上流と同期
- パッケージ更新: linux-cachyos 6.3.4, cachy-browser 113.0.1, mesa 23.1.1, python 3.11

**バグ修正**

- netinstall: パッケージ変更に伴う軽微な修正
- スライド: 最新の変更を反映するようスライド6を更新

23.04
-----

**新機能**

- Qtile デスクトップ環境を導入
- mhwd を刷新 (Rust で書き直し、GPU およびネットワークカード用プロファイルを簡素化し、大量の古いコードを削除)
- パッケージ更新: linux-cachyos 6.2.12, cachy-browser 112.0.1, mesa 23.0.3, zfs-utils 2.1.11

**バグ修正**

- f2fs: systemd との不具合があるため "atgc" マウントオプションを削除

23.03.1
-------

**新機能**

- パッケージ更新: linux-cachyos 6.2.7, cachy-browser 111.0

**バグ修正**

- 上流の Calamares の不具合コミットによる lightdm ディスプレイマネージャーとの問題を修正
- オフラインインストール時のキーリングの不具合を修正
- Refind: 現在の6.2カーネルは rEFInd との相性が良くないため、デフォルトで linux-cachyos-lts を使用するように

23.03
-----

**新機能**

- rEFInd ブートローダーを追加
- MHWD による NVIDIA ドライバの自動インストールに対応
- ZFS インストールの暗号化に対応
- ネットインストールに Hyprland を追加
- CachyOS-KDE-Settings で KDE のデフォルトテーマを使用するように (CachyOS テーマも引き続きプリインストールされており利用可能)
- パッケージ更新: linux-cachyos 6.2.2, mesa 23.0.0, cachy-browser 110.0.1, plasma 5.27.2
- Calamares のブートローダーモジュールを全面的に見直し・改善
- ISO に GPG 鍵による署名を付与するように
- MHWD を改善・更新
- Calamares を上流と同期

**バグ修正**

- 「パーティションを置換」オプションでファイルシステムを選択できるように
- スライド3の誤字を修正
- nouveau の不具合を修正し、モジュールが正しく読み込まれるように
- MHWD: Intel/ATI および Nouveau で modesetting を使用するように
- 起動時の問題を引き起こしていたため、ライブ ISO の mkinitcpio から zfs フックを削除
- アップデートは SourceForge のミラーからダウンロードできます

23.02
-----

**新機能**

- cachyos-community-v3 リポジトリを追加
- ネットインストールに Budgie、MATE、LXDE デスクトップ環境を追加
- bluetooth.service をデフォルトで有効化
- F2FS および GRUB を再度有効化し、動作するように修正
- パッケージ更新: linux-cachyos 6.1.10, mesa 22.3.4, zfs-utils 2.1.9, glibc 2.37, cachy-browser 109.0.1

**バグ修正**

- ミラーの評価に失敗した場合、rate-mirrors で未ランクのミラーへフォールバックするように
- cachyos-rate-mirrors の fetch-mirrors-timeout を延長
- ミラーリストの問題を防ぐため hosts に GitHub を追加
- syslinux の BIOS 用ブートエントリを更新

23.01
-----

**新機能**

- Calamares スライドを見直し・更新
- ネットインストールに UKUI デスクトップ環境を追加
- ネットインストールに Cinnamon デスクトップ環境を追加
- カーネルコマンドライン: CachyOS ではデフォルトで zram を使用しているため、zswap をデフォルトで無効化
- Calamares を最新コミットに更新
- LLVM 15 をデフォルトで搭載
- パッケージ更新: linux-cachyos 6.1.7, mesa 22.3.3, Plasma 5.26.5, llvm 15.0.7, gcc 12.1.1, binutils 2.40, zfs-utils 2.1.8, nvidia 525.85.05
- CLI インストーラーを更新

**バグ修正**

- オフラインインストールでも remove-ucode の shellprocess が実行されるように
- netinstall から pamac を削除
- ランク付けされた CachyOS ミラーがインストール先へ正しくコピーされるように
- power-profile-daemon をデフォルトでは有効化しないように

22.12
-----

**新機能**

- ISO ブートローダーに新しい GRUB 背景を設定
- UEFI システム向けに memtest を同梱
- KDE インストールに CachyOS-sddm-theme を追加
- ISO 作成時の自動バージョンスクリプトを追加
- Calamares を最新コミットに更新
- CachyOS と Arch の両方のミラーをランク付けする "cachyos-rate-mirrors" でミラーを評価するように
- パッケージ更新: カーネル 6.1.1, mesa 22.3.1, plasma 5.26.4 など
- Kofuku デスクトップ環境を削除
- 新しい AMD カードに対応するため、LLVM 15 を同梱した追加 ISO を用意

**バグ修正**

- GNOME を ISO として使用した際の Calamares の不具合を修正
- オフラインおよびオンラインインストールの両方で zfshostid が正しく動作するよう修正
- Arch Linux のデフォルトに合わせるため、initcpiocfg モジュールに "kms" フックを追加
- そのほかの ISO に関する修正

22.11
-----

**新機能**

- Calamares とその設定ファイルを単一パッケージとして同梱
- netinstall のパッケージ構成を全面的に整理
- 不要なマイクロコードを自動削除するモジュールを追加
- 必要 RAM 容量を2.5GB に削減
- Btrfs に必要なパッケージは Btrfs 使用時のみインストールするように
- Calamares を最新コミットに更新
- ISO ブートローダーに背景画像を設定
- 主要パッケージのアップデート (mesa、カーネルなど)
- systemd-network を NetworkManager に置き換え

**バグ修正**

- ISO から qemu-quest-agent.service を削除
- オフラインインストールが動作しなくなるため copytoram を完全に無効化
- mkinitcpio.conf を更新
- そのほかの ISO に関する修正

22.10
-----

**新機能**

- x86-64-v3 を自動検出するパッチを pacman に追加したため、x86-64-v3 インストールで Architecture=auto を使用するように
- パッケージがどのリポジトリからインストールされたかを pacman で表示するように
- ブートローダー選択で EFI の有無を自動検出し、非 EFI 環境ではデフォルトで GRUB を選択するように
- zram が自動で動的に生成されるため、スワップの選択肢をデフォルトで無効化
- Calamares を最新コミットに更新
- 最小 RAM 要件を4GB に設定
- cachyos-grub-theme を削除

**バグ修正**

- 上流で修正されるまで SSD および HDD の fstab 自動検出を無効化
- Btrfs サブボリュームが二重に作成される不具合を修正
- ISO の GRUB ブートローダーに不足していたマイクロコードを追加
- modeset を設定しないフォールバック起動モード (nomodeset) を追加
- そのほかの ISO に関する修正

22.09
-----

**新機能**

- Calamares を最新の3.3ブランチへ更新 (バグ修正および新機能を追加)
- GUI ISO に TUI インストーラーを同梱 ("cachyos-installer" で利用可能)
- Calamares でインストール先ストレージが SSD か HDD かを自動検出し、fstab オプションを適切に調整するように
- nouveau との問題を防ぐため、最新世代の NVIDIA GPU (9xx 以降) 向けの専用ブートエントリを追加
- fstab および ZFS のマウントオプションを更新
- デフォルトブラウザとして cachy-browser がインストールされるため、Firefox をデフォルトインストールから除外

**バグ修正**

- インストール処理中の問題を防ぐため、netinstall モジュールから cachyos-gaming-meta を削除
- netinstall のパッケージを更新し、いくつかの不具合を修正
- Openbox のインストールを修正
- 通常の翻訳修正

22.07
-----

**新機能**

- ブートローダー選択: オンラインインストール時に GRUB と systemd-boot のどちらかをえらべるように
- オンラインインストール時に常に最新の Calamares をインストールするようにし、オンライン経由で即座にバグ修正を反映できるように
- 必要なドライバ (フリードライバ) を自動インストールする mhwd モジュールを Calamares に追加
- インストール時の Calamares に新しい画像スライドを追加
- fstab および ZFS のマウントオプションを更新
- HiDPI に対応

**バグ修正**

- Calamares のロケールに関するバグを修正
- 現時点で動作しないため (Calamares 側の問題)、GRUB ブートローダーから F2FS を削除 (systemd-boot では引き続き利用可能)
- Calamares で正しいデフォルトファイルシステムが表示されるように
- GNOME ISO の不具合を修正
- オフラインインストール向けにライブ ISO で不足していたパッケージを追加
- Btrfs スワップと LUKS 暗号化の不具合を修正
- 通常の翻訳修正

22.06
-----

以下の既知のバグを修正しました。

- 汎用 CPU 使用時にインストールが失敗する不具合
- KDE により ZFS パーティションが自動マウントされてしまい、ISO への自動ログインが動作しなくなる不具合

**改善**

- サーバーのファイアウォール設定を修正 (Cloudflare によりユーザーが「ボット」としてブロックされ、インストール時にエラーが発生する原因になっていました)
- GNOME、Xfce、Openbox のテーマ設定に対応
- Wiki を更新

**CachyOS - Kernel - Manager**
あわせて、CachyOS-Kernel-Manager の公開をお知らせします。
リポジトリからカーネルをインストールできるだけでなく、GUI から独自のカーネルビルドを設定でき、用途に合わせてとてもかんたんにカスタマイズできます。

カーネルのコンパイル時には以下のオプションをえらべます。

- スケジューラ (BMQ、BORE、cacULE、CFS、PDS、TT)
- NUMA の無効化/有効化
- KBUILD CFLAGS (-O3 または -O2)
- performance ガバナーをデフォルトに設定
- BBR2 の有効化
- ティックレート (500Hz、600Hz、750Hz、1000Hz)
- tickless (idle、periodic、full)
- MQ-Deadline I/O スケジューラの無効化
- Kyber I/O スケジューラの無効化
- MG-LRU の有効化/無効化
- DAMON の有効化/無効化
- Speculative page fault の有効化/無効化
- LRNG (Linux Random Number Generator) の有効化/無効化
- カーネル自動最適化の適用 (CPU のマイクロアーキテクチャを自動検出)
- カーネル最適化の手動選択 (CPU マイクロアーキテクチャの一覧から番号で選択可能)
- デバッグの無効化 (カーネルサイズを削減)
- nf cone の有効化/無効化
- LTO の有効化 (Full、Thin、No)

22.05
-----

CachyOS は1年前に設立されました。約1年の開発期間を経て、GUI インストーラー初の安定版リリースを発表できることを大変誇りに思います。
リポジトリ管理、カーネル開発、インフラ、テーマ設定などの調査と検証に多くの時間を費やし、それらすべてを CachyOS GUI インストーラーに統合しました。
インストーラーに実装したすべての機能は、完全にカスタマイズ可能な体験をお届けするためのものです。

最も注目すべき変更点は、オンラインインストールに pacstrap を採用して完全にクリーンなインストール環境を構築できるようにしたこと、そして ZFS ファイルシステムへネイティブに完全対応したことです。

Discord にはメッセージの文字数制限があるため、発表の全文は以下をご覧ください。

<https://discuss.cachyos.org/t/cachyos-gui-installer-changelog/>

以下からダウンロードできます。
<https://mirror.cachyos.org/ISO/kde/220522/>
<https://sourceforge.net/projects/cachyos-arch/>
