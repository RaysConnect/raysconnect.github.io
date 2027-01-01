<p align="center">
  <a href="https://raysconnect.github.io/">
    <img src="./social-preview.png" alt="Rays Connect — Your connection. Your choice." width="100%">
  </a>
</p>

<p align="center">
  <strong>SOCKS5 and system VPN clients with flexible routing.</strong><br>
  <a href="https://raysconnect.github.io/">Official website</a> ·
  <a href="https://github.com/RaysConnect/rays-connect/releases/tag/v1.1.5">Windows and AMD64 server release</a> ·
  <a href="https://github.com/RaysConnect/rays-connect/releases/tag/v1.1.4">Android, Mac and Linux desktop release</a> ·
  <a href="https://github.com/RaysConnect/rays-connect/releases/tag/v0.2.0">Earlier downloads</a> ·
  <a href="https://github.com/RaysConnect/rays-connect/issues">Report an issue</a>
</p>

Rays Connect connects your device to a Rays server through a profile supplied by
your administrator. Choose a local SOCKS5 proxy or a system VPN, use automatic
transport selection, and control which destinations connect directly.

This repository hosts the [Rays Connect website](https://raysconnect.github.io/).
To connect, import a profile from your server administrator or set up your own server.

## Downloads

To update Android, install the universal APK over your current version. If Android reports a signing conflict, save your profile before uninstalling. Ask your administrator for a replacement if your profile is private.

| Platform | Version | Package | Requirements |
| --- | --- | --- | --- |
| Windows | **1.1.5** | [EXE](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.5/rays-connect-windows-x64-setup.exe) · [MSI](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.5/rays-connect-windows-x64.msi) | Windows 10/11 x64, Edge WebView2 |
| Android | **1.1.4** | [Universal APK](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.4/rays-connect-android-universal.apk) | Android 7.0+, ARM and x86 |
| macOS | **1.1.4** | [Apple Silicon DMG](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.4/rays-connect-macos-arm64.dmg) | Apple Silicon / ARM64 |
| Linux | **1.1.4** | [AMD64 DEB](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.4/rays-connect-linux-amd64.deb) · [ARM64 DEB](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.4/rays-connect-linux-arm64.deb) | Ubuntu 24.04 or compatible on AMD64, Debian 12 or compatible on ARM64 |

Windows EXE installs for the current user. MSI supports machine-wide deployment. Choose one format. Windows installers are not Authenticode-signed.
The macOS 1.1.4 package is ad-hoc signed and has no Apple notarization.

Use the [Windows checksums](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.5/SHA256SUMS.txt) for 1.1.5 and the [Android, macOS and Linux desktop checksums](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.4/SHA256SUMS.txt) for 1.1.4.

### Headless Linux server

| Architecture | Server archive | Checksum | Requirements |
| --- | --- | --- | --- |
| AMD64 (x86_64) | [1.1.5 tar.gz](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.5/rays-connect-server-linux-amd64.tar.gz) | [SHA-256](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.5/SHA256SUMS-headless-linux.txt) | glibc 2.34 or newer |
| ARM64 (aarch64) | [1.1.1 tar.gz](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.1/rays-connect-server-linux-arm64.tar.gz) | [SHA-256](https://github.com/RaysConnect/rays-connect/releases/download/v1.1.1/SHA256SUMS-headless-linux-arm64.txt) | glibc 2.28 or newer |

The JSON launcher requires Python 3.9 or newer. [Create a server configuration](https://raysconnect.github.io/server-config.html) and follow the [headless setup guide](https://github.com/RaysConnect/rays-connect#on-a-headless-linux-server).

## Get connected

1. Install the package for your device from the official links above.
2. Import your administrator's profile using a file, clipboard or QR code where supported.
3. Leave the transport on **Auto** to select an available endpoint, including
   configured Worker transports. Available choices depend on your profile.
4. Choose **SOCKS proxy** or **System VPN**, press Start and wait for Ready.
   SOCKS applications must use the displayed local proxy address, normally
   `127.0.0.1:1080`. VPN mode requires Android VPN consent or desktop administrator
   approval for the VPN helper.

5. On Android, use **Settings → Add Quick Settings button**, then accept Android's
   tile prompt. Allow notifications to see connection status and the **Disconnect**
   action. The tile can start or stop the saved connection.

## Client features

- **Android quick controls:** a Quick Settings tile and a notification Disconnect
  action. The connection runs in a separate foreground service process and
  continues when the app window is dismissed. Android force-stop still stops it.
- **Two connection modes:** local SOCKS5 and system VPN integration.
- **Automatic transport selection:** qualifying endpoints and warm alternatives
  help new connections recover when a carrier stalls. Manual selection pins one
  endpoint and disables automatic fallback.
- **Direct routing:** domain, suffix, IP and CIDR rules on current desktop and
  Android clients. Direct destinations bypass the Rays tunnel. Reconnect after
  changing routing policy. Android also supports application routing policies.
- **Profile tools:** QR, clipboard and file import, with sharing controls for private profiles.
- **Device-aware interface:** bottom navigation on mobile, settings, themed
  scrollbars and dropdowns constrained to the visible screen.
- **Optional administration:** management is available when configured; your
  administrator manages profiles, quotas and server infrastructure.

## Verification and performance

See the [Windows and AMD64 server 1.1.5 release notes](https://github.com/RaysConnect/rays-connect/releases/tag/v1.1.5) for connection recovery changes and test results.

### Earlier 1.1.4 checks

**1.1.4** includes a new connection view for phones, tablets and desktops. The Android app follows the device rotation preference. Motion follows the system setting for reduced motion.

The Android APK upgraded in place from 1.1.1 in an Android API 36 emulator. Desktop startup checks passed on Apple Silicon, Ubuntu 24.04 AMD64 and Debian 12 ARM64. The interface audit used 16 viewport sizes, both themes, English and Persian. See the [release notes](https://github.com/RaysConnect/rays-connect/releases/tag/v1.1.4) for verification details.

### Earlier 1.1.0 connectivity checks

Windows, Android, macOS ARM64 and Linux AMD64 **1.1.0** passed bounded live SOCKS and system VPN checks.
Mac and Ubuntu each passed 24/24 VPN web requests over about seven minutes,
a 1 MiB download and exact upload echo. Direct-domain suffix rules passed in
both modes, and force-close tests restored physical network routes. An initial
Mac VPN attempt needed a stop/start before the passing runs. Linux AMD64 was
tested on Ubuntu 26.04.1; Linux ARM64 1.1.0 is build-verified only; runtime testing was not performed.
The Android 1.1.0 release was tested on a physical Xiaomi phone, including
DNS, exact upload integrity, bulk downloads and concurrent requests. VPN checks
ran from a separate application UID. CPU, memory, thread count and temperature
were sampled during transfers and idle periods, including the isolated WebView
renderer. Background UI status polling pauses while the native VPN monitor continues.

The 16 October Android refresh passed 29/29 VPN checks with its UI closed and
17/17 SOCKS checks on the physical phone. The connection survived dismissing
the app from recent apps. A 45-second sample with only the connection process
running measured about 23–24 MiB PSS. Initial network retries were needed; these
results are bounded connectivity and lifecycle checks.

These checks do not establish day-long stability, battery life, streaming quality
or throughput guarantees. Performance depends on the device, access network,
transport and server. Existing TCP sessions cannot migrate between servers.
For 0.2.0, SOCKS was verified on macOS ARM64, Android ARM64 and Linux AMD64;
Linux ARM64 was build-only, and VPN testing was skipped. See the
[release notes](https://github.com/RaysConnect/rays-connect/releases) for exact scope.

## Integrity and support

Compare your package with `SHA256SUMS.txt` from the **same release** before
installation. Releases include third-party notices and signing information.
For example, in PowerShell:

```powershell
Get-FileHash .\rays-connect-android-universal.apk -Algorithm SHA256
```

If Android stops the VPN after clearing recent apps or running a vendor cleaner,
open Rays again and check restrictions on background VPN services. Report
reproducible problems through [GitHub Issues](https://github.com/RaysConnect/rays-connect/issues)
with the app version, OS, connection mode and a redacted error. Never post profiles,
tokens, private keys or administrator passwords.

The [application repository](https://github.com/RaysConnect/rays-connect) hosts the source code, signed Android packages, desktop installers and previous releases.

## Website credits

The network globe uses [Natural Earth](https://www.naturalearthdata.com/) land data via [World Atlas](https://github.com/topojson/world-atlas). Platform marks come from [Font Awesome Free](https://fontawesome.com/) by Fonticons, Inc. under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The site uses [DM Sans](fonts/OFL.txt).
