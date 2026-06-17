<div align="center">

# 🌌 hyprthemer

**A sleek and interactive CLI tool to search, install, and rollback Hyprland desktop themes.**

[![npm version](https://img.shields.io/npm/v/hyprthemer?style=for-the-badge&color=b4befe&labelColor=313244)](https://www.npmjs.com/package/hyprthemer)
[![npm downloads](https://img.shields.io/npm/dm/hyprthemer?style=for-the-badge&color=a6e3a1&labelColor=313244)](https://www.npmjs.com/package/hyprthemer)
[![GitHub license](https://img.shields.io/github/license/Lumanis45/hyprthemer?style=for-the-badge&color=7aa2f7&labelColor=313244)](https://github.com/Lumanis45/hyprthemer/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/Lumanis45/hyprthemer?style=for-the-badge&color=f9e2af&labelColor=313244)](https://github.com/Lumanis45/hyprthemer)

---
*Stop manually editing symlinks. Manage your Hyprland rice with elegance.*
</div>

## ✨ Features

* **Interactive TUI:** Beautiful step-by-step menus powered by `@clack/prompts`.
* **Theme Store:** Instantly search and download verified Hyprland configurations.
* **Fast & Safe:** Written in modern Node.js, uses `smol-toml` for blazing fast config parsing.
* **Rollback System:** Made a mistake? Revert to your previous configuration with a single command.

## 🚀 Installation
📋 Requirements & Compatibility:
* hyprthemer is a platform-independent Node.js tool and can run on any Linux distribution.
* However, it is specifically tailored for Hyprland composite manager environments.
  It is highly recommended to use it on Arch-based distributions, as most Hyprland themes and components (eww, waybar, specialized fonts) are more easily accessible via pacman and AUR.
* Make sure you have [Node.js](https://nodejs.org/) installed on your system.  

Arch:
```bash
sudo pacman -S nodejs
```
Then run:
```bash
npm install -g hyprthemer
```
## 🛠️ Usage
Simply run the tool in your terminal to open the interactive wizard:
```bash
hyprthemer --help
```
### How to upload your theme? 
Goto [hyprthemer-registry](https://github.com/Lumanis45/hyprthemer-registry), and read README.md

### CLI Arguments
You can bypass the interactive menu by using direct commands:
```bash
# Search for a theme
hyprthemer search <theme-name>

# Install a specific theme
hyprthemer install <theme-name>

# Rollback to the previous configuration
hyprthemer rollback
```
## 📦 Dependencies
`hyprthemer` is built with minimalism in mind and relies only on a few high-quality packages:
* cac — Configuration-driven CLI apps parser
* @clack/prompts — Beautiful terminal prompts
* picocolors — Tiny terminal text coloring
* fs-extra — Better file system methods
* smol-toml — Fast and small TOML parser
## 📄 License
This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.
