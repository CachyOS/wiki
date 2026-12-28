---
title: Miért válasszam a CachyOS operációs rendszert?
description: Miért lehet számomra jobb választás a CachyOS operációs rendszer választása?
tableOfContents:
  minHeadingLevel: 1
  maxHeadingLevel: 4
---

A CachyOS egy teljesítményközpontú Arch Linux disztribúció, amely stabil, hatékony és felhasználóbarát számítástechnikai környezetet biztosít. Egy gördülő kiadású operációs rendszer teljes teljesítményét és rugalmasságát kínálja, fejlett optimalizálásokkal és egyedi eszközlánccal, amely egyszerűsíti a felhasználói élményt az új és a tapasztalt felhasználók számára egyaránt.

## Teljesítmény és optimalizálás

### Optimalizált szoftvercsomagok és optimizált szoftvercsomag-tárolók

A CachyOS **[optimizált szoftvercsomagok](https://packages.cachyos.org/)** széles választékát kínálja, tehát ezek a szoftvercsomagok egy adott CPU-architektúrához célzottan lettek lefordítva forráskódból binárisan futtatható kódra. A célzott kódfordítás által optimizált szoftvercsomagok választéka magában foglalja az `x86-64-v3`, `x86-64-v4`, és `Zen4+` rendszerek támogatását, így biztosítva azt, hogy a szoftver forráskódból úgy épüljön fel, hogy teljes mértékben kihasználja a hardver képességeit a jelentős teljesítménynövekedés érdekében.

Tekintse meg az **[optimizált szoftvercsomag-tárolók](/hu/features/optimized_repos)** részletes útmutatóját az optimalizált szoftvercsomag-tárolóink alaposabb megismerése érdekében.

### Egyedi kernel a teljesítményre és a stabilitásra hangolva

Eltekintve a CachyOS alap kernel-javítókészletétől (amely különféle kernelparamétereket hangol az asztali válaszkészségének feljavítása érdekében) a CachyOS kiválasztja azokat a kernel-javításkészleteket, amelyek a kernel fejlesztésénél nem kerültek rá a fejlesztési fővonalra, vagy amelyek nem szerepelnek a kernel stabil verziójában.

Ezért ezek a kerneljavítások belső tesztelésnek vannak alávetve, még mielőtt ki lennének adva a felhasználóknak. Mindez azért történik, hogy bizonyosságot nyerjen az, hogy a kerneljavítások nem befolyásolják az operációs rendszer stabilitását. A CachyOS által biztosított javítások teljes listáját a [Kernel](/hu/features/kernel) című leírásban találja.

### Fejlett CPU-ütemező támogatás

A CachyOS a legújabb CPU-ütemező-optimalizálással szállítja a kerneleket, annak érdekében, hogy zökkenőmentes és interaktív asztalt biztosítson még nagy terhelés mellett is.

* **EEVDF (Alapértelmezett Linux kernelütemező):** Bár kiváló az általános átviteli sebességhez, a CachyOS kernel egyéni **[EEVDF tunables|EEVDF hangolhatóságot](https://github.com/CachyOS/linux/blob/6.15/cachy/kernel/sched/fair.c#L79-81)** is tartalmaz az asztali válaszadás feljavítása érdekében.

* **[BORE](https://github.com/firelzrd/bore-scheduler) (Burst-Oriented Response Enhancer):** A maximális interaktivitást igénylő felhasználók számára kerneljeink támogatják a BORE ütemezőt, egy olyan javítócsomagot, amely az EEVDF-et fejleszti annak érdekében, hogy gördülékenyebb élményt nyújtson intenzív munkaterhelések során.
  * KIZÁRÓLAG a `linux-cachyos-bore` és `linux-cachyos-rt-bore` kernelváltozatokon érhető el.

További információkat a CachyOS által kínált kernelekről és a sched-ext keretrendszerről a **[Kernel](/hu/features/kernel)** és **[sched-ext](/hu/configuration/sched-ext)** című leírásokban talál.

## Testreszabás és felhasználóbarát segédprogramok

### [Automated Hardware Detection](/hu/features/chwd/chwd/)

A CachyOS tartalmaz egy egyéni hardverészlelő segédprogramot, amely automatikusan azonosítja és telepíti a számítógéphez szükséges illesztőprogramokat és szoftvercsomagokat. Ezáltal szükségtelenné válik a manuális úton történő illesztőprogram-keresés, így Ön időt és erőfeszítést takaríthat meg az operációs rendszer feltelepítése után.

### Testreszabható feltelepítési folyamat

A CachyOS telepítője lehetővé teszi a felhasználóknak az operációs rendszer testreszabását, az asztali környezet, a szoftvercsomagok, a fájlrendszer, a boot manager, a kernel és egyebek kiválasztását:

- [Asztali környezetek](/hu/installation/desktop_environments/)
- [Rendszerindítás kezelő programok](/hu/installation/boot_managers/)
- [Kernelváltozatok](/hu/features/kernel#változatok)
- [Fájlrendszerek](/hu/installation/filesystem)
- [Egyéni szoftvercsomagok, amelyeket a telepítés során bele kell foglalni telepítésbe](https://github.com/CachyOS/cachyos-calamares/blob/cachyos-limine-qt6/src/modules/netinstall/netinstall.yaml)

### CachyOS egyéni alkalmazások

A CachyOS saját alkalmazás-szoftvercsomagokat fejleszt és tart fenn a rendszerkezelés egyszerűsítése és a felhasználói élmény fokozása érdekében.

A CachyOS által jelenleg fejlesztett és karbantartott alkalmazások listája:

-   **[CachyOS Hello](https://github.com/CachyOS/CachyOS-Welcome):** Üdvözlőalkalmazás a finomhangolások vezérléséhez, javítások alkalmazásához és szoftvercsomagok feltelepítéséhez.
-   **[CachyOS Package Installer](https://github.com/CachyOS/packageinstaller):** Ezzel az alkalmazással Ön képes lesz telepíteni és eltávolítani a szoftvercsomagokat, frissíteni tudja az operációs rendszert, továbbá, képes lesz megtekinteni az AUR szoftvercsomag-tárolóban lévő szoftvercsomagokat, valamint képes lesz kezelni a Flatpak és AppImage szoftvercsomagokat.
-   **[CachyOS Kernel Manager](https://github.com/CachyOS/kernel-manager):** Ezen alkalmazás segítségével Ön a számítógépre könnyedén feltelepíthet kerneleket a szoftvercsomag-tárolóból, beállíthat saját szoftvercsomag-tárolókat, és kezelheti a `sched-ext` keretrendszert.
-   **[cachyos-rate-mirrors](https://github.com/CachyOS/rate-mirrors):** A `pacman` szoftvercsomag-kezelő segédprogram letöltési sebességének optimalizálása érdekében automatikusan rangsorolja az Arch és CachyOS tükörszervereket.
-   **[systemd-boot-manager](https://github.com/CachyOS/systemd-boot-manager):** Automatikusan új boot bejegyzéseket generál a `systemd-boot` számára, amelyek könnyen beállíthatók az `/etc/sdboot-manage.conf` fájlon keresztül.

## Barátságos és aktív közösség

A CachyOS legnagyobb erőssége a bővülő közösség. A közösség tagjai segítik egymást azáltal, hogy tippeket osztanak meg, támogatást nyújtanak, és hozzájárulnak a projekt sikeréhez. Visszajelzése segít nekünk a CachyOS-élmény folyamatos fejlesztésében.

Csatlakozzon hozzánk és váljon a közösség részévé a CachyOS **[CachyOS Discord](https://discord.gg/cachyos-862292009423470592)** szerveren és a **[CachyOS fórumon](https://discuss.cachyos.org/)**.
