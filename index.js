#!/usr/bin/env node
import { cac } from "cac";
import * as p from "@clack/prompts";
import color from "picocolors";
import fs from "fs-extra";
import path from "path";
import os from "os";
import { execSync } from "child_process";
import { parse } from "smol-toml";

const cli = cac("hyprthemer");
const THEMES_DIR = path.join(os.homedir(), ".hyprthemer");
const CONFIG_PATH = path.join(THEMES_DIR, "config.json");
const REGISTRY_URL =
  "https://raw.githubusercontent.com/Lumanis45/hyprthemer-registry/refs/heads/main/index.json";

const locales = {
  en: {
    select_lang: "Select your language / Оберіть мову / Выберите язык",
    intro_search: "  HYPRTHEMER - THEME SEARCH ",
    intro_install: "  HYPRTHEMER - INSTALLATION ",
    search_start: "Scanning GitHub CDN registry...",
    registry_ok: "Registry successfully updated",
    not_found: "No themes found for query",
    try_again: "Try a different keyword.",
    found_matches: "Found matches",
    search_outro: "Install a theme using: hyprthemer install <author/repo>",
    check_registry: "Checking theme in registry...",
    theme_not_registered: "is not registered in the repository.",
    theme_found: "Theme found",
    by_author: "by",
    confirm_msg: "Apply theme? Current configs will be backed up.",
    cancel_msg: "Installation cancelled by user.",
    clone_start: "Cloning repository into ~/.hyprthemer/...",
    clone_ok: "Theme sources successfully downloaded.",
    clone_err: "Failed to clone the theme repository.",
    manifest_err: "Critical error: theme.toml is missing in the repository!",
    links_start: "Creating backups and linking files...",
    links_ok: "Symlinks successfully deployed!",
    links_err: "Error occurred while creating symlinks.",
    hooks_start: "Applying environment changes (post_install)...",
    hooks_ok: "Environment successfully restarted!",
    hooks_warn: "post_install hook finished with a warning.",
    outro_done: " ✔ Success! Theme applied.",
    intro_rollback: " 󱖈 HYPRTHEMER - ROLLBACK ",
    no_backups: "No backups found to restore.",
    select_backup: "Select a checkpoint to restore:",
    rollback_start: "Restoring configurations from backup...",
    rollback_ok: "Configurations successfully restored!",
    rollback_err: "Error occurred during rollback process.",
    network_err: "Network error. Check your connection and try again.",
    intro_list: "  HYPRTHEMER - LOCAL THEMES ",
    no_local_themes:
      "No local themes installed yet. Use 'search' to find some!",
    local_themes_found: "Locally installed themes",
    intro_init: " ⚙️ HYPRTHEMER - THEME INIT ",
    init_name_prompt: "Enter theme name:",
    init_desc_prompt: "Enter theme description:",
    init_ok: "Template theme.toml successfully created in current directory!",
    init_exists: "Critical: theme.toml already exists here.",
  },
  ru: {
    select_lang: "Выберите язык / Select your language / Оберіть мову",
    intro_search: "  HYPRTHEMER - ПОИСК ТЕМ ",
    intro_install: "  HYPRTHEMER - УСТАНОВКА ",
    search_start: "Сканируем реестр GitHub CDN...",
    registry_ok: "Реестр успешно обновлен",
    not_found: "По запросу ничего не найдено",
    try_again: "Попробуй изменить поисковый запрос.",
    found_matches: "Найдено совпадений",
    search_outro:
      "Установи понравившуюся тему: hyprthemer install <author/repo>",
    check_registry: "Проверяем наличие темы в реестре...",
    theme_not_registered: "не зарегистрирована в реестре.",
    theme_found: "Тема найдена",
    by_author: "от автора",
    confirm_msg: "Применить тему? Текущие конфиги будут забэкаплены.",
    cancel_msg: "Установка отменена юзером.",
    clone_start: "Клонируем репозиторий в ~/.hyprthemer/...",
    clone_ok: "Исходники темы успешно загружены.",
    clone_err: "Не удалось склонировать репозиторий темы.",
    manifest_err:
      "Критическая ошибка: в репозитории темы отсутствует theme.toml!",
    links_start: "Создаем резервные копии и связываем файлы...",
    links_ok: "Симлинки успешно развернуты!",
    links_err: "Ошибка при создании симлинков.",
    hooks_start: "Применяем изменения в окружении (post_install)...",
    hooks_ok: "Окружение успешно перезапущено!",
    hooks_warn: "Хук post_install выполнился с предупреждением.",
    outro_done: " ✔ Готово! Тема успешно натянута на систему.",
    intro_rollback: " 󱖈 HYPRTHEMER - ОТКАТ СИСТЕМЫ ",
    no_backups: "Точки восстановления не найдены.",
    select_backup: "Выберите бэкап для восстановления:",
    rollback_start: "Восстанавливаем оригинальные конфиги...",
    rollback_ok: "Предыдущие конфиги успешно возвращены!",
    rollback_err: "Ошибка при выполнении отката.",
    network_err: "Ошибка сети. Проверьте подключение и повторите попытку.",
    intro_list: "  HYPRTHEMER - ЛОКАЛЬНЫЕ ТЕМЫ ",
    no_local_themes:
      "Локальные темы еще не установлены. Используй 'search' для поиска!",
    local_themes_found: "Установленные темы на ПК",
    intro_init: " ⚙️ HYPRTHEMER - ИНИЦИАЛИЗАЦИЯ ",
    init_name_prompt: "Введите название темы:",
    init_desc_prompt: "Введите описание темы:",
    init_ok: "Шаблон theme.toml успешно создан в текущей папке!",
    init_exists:
      "Критическая ошибка: theme.toml уже существует в этой директории.",
  },
  uk: {
    select_lang: "Оберіть мову / Select your language / Выберите язык",
    intro_search: "  HYPRTHEMER - ПОШУК ТЕМ ",
    intro_install: "  HYPRTHEMER - ВСТАНОВЛЕННЯ ",
    search_start: "Скануємо реєстр GitHub CDN...",
    registry_ok: "Реєстр успішно оновлено",
    not_found: "За запитом нічого не знайдено",
    try_again: "Спробуй змінити пошуковий запит.",
    found_matches: "Знайдено збігів",
    search_outro:
      "Встановіть тему, яка сподобалась: hyprthemer install <author/repo>",
    check_registry: "Перевіряємо наявність теми в реєстрі...",
    theme_not_registered: "не зареєстрована в реєстрі.",
    theme_found: "Тему знайдено",
    by_author: "від автора",
    confirm_msg: "Застосувати тему? Поточні конфіги будуть забекаплені.",
    cancel_msg: "Встановлення скасовано користувачем.",
    clone_start: "Клонуємо репозиторій у ~/.hyprthemer/...",
    clone_ok: "Вихідні файли теми успішно завантажено.",
    clone_err: "Не вдалося склонувати репозиторій теми.",
    manifest_err: "Критична помилка: у репозиторії теми відсутній theme.toml!",
    links_start: "Створюємо резервні копії та зв’язуємо файли...",
    links_ok: "Симлінки успішно розгорнуто!",
    links_err: "Помилка при створенні симлінків.",
    hooks_start: "Застосовуємо зміни в оточенні (post_install)...",
    hooks_ok: "Оточення успішно перезапущено!",
    hooks_warn: "Хук post_install виповнився з попередженням.",
    outro_done: " ✔ Готово! Тему успішно натягнуто на систему.",
    intro_rollback: " 󱖈 HYPRTHEMER - ВІДКАТ СИСТЕМИ ",
    no_backups: "Точки відновлення не знайдені.",
    select_backup: "Оберіть бекап для відновлення:",
    rollback_start: "Відновлюємо оригінальні конфіги...",
    rollback_ok: "Попередні конфіги успішно повернуто!",
    rollback_err: "Помилка при виконанні відкату.",
    network_err: "Помилка мережі. Перевірте підключення та спробуйте ще раз.",
    intro_list: "  HYPRTHEMER - ЛОКАЛЬНІ ТЕМИ ",
    no_local_themes:
      "Локальні теми ще не встановлені. Використовуй 'search' для пошуку!",
    local_themes_found: "Встановлені теми на ПК",
    intro_init: " ⚙️ HYPRTHEMER - ІНІЦІАЛІЗАЦІЯ ",
    init_name_prompt: "Введіть назву теми:",
    init_desc_prompt: "Введіть опис теми:",
    init_ok: "Шаблон theme.toml успішно створено в поточній папці!",
    init_exists: "Критична помилка: theme.toml вже існує в цій директорії.",
  },
};

const expandHome = (filepath) => {
  if (filepath.startsWith("~")) {
    return path.join(os.homedir(), filepath.slice(1));
  }
  return filepath;
};

async function getLangPack() {
  await fs.ensureDir(THEMES_DIR);

  if (await fs.pathExists(CONFIG_PATH)) {
    const config = await fs.readJson(CONFIG_PATH);
    if (config.lang && locales[config.lang]) {
      return locales[config.lang];
    }
  }

  p.intro(color.bgCyan(color.black(" 🍚 HYPRTHEMER SETUP ")));
  const chosenLang = await p.select({
    message: locales.en.select_lang,
    options: [
      { value: "en", label: "English" },
      { value: "uk", label: "Українська" },
      { value: "ru", label: "Русский" },
    ],
  });

  if (p.isCancel(chosenLang)) {
    process.exit(0);
  }

  await fs.writeJson(CONFIG_PATH, { lang: chosenLang });
  return locales[chosenLang];
}

async function fetchRegistry() {
  try {
    const res = await fetch(REGISTRY_URL);
    if (!res.ok) throw new Error();
    return await res.json();
  } catch (err) {
    return null;
  }
}

cli
  .command(
    "search [query]",
    "Search themes in global registry (leave empty to view all)",
  )
  .action(async (query) => {
    const t = await getLangPack();
    p.intro(color.bgCyan(color.black(t.intro_search)));

    const s = p.spinner();
    s.start(t.search_start);
    const registry = await fetchRegistry();

    if (!registry) {
      s.stop(color.red("Error!"));
      p.cancel(t.network_err);
      process.exit(1);
    }
    s.stop(t.registry_ok);

    const results = Object.entries(registry).filter(([key, info]) => {
      if (!query) return true;

      const searchKey = query.toLowerCase();
      return (
        key.toLowerCase().includes(searchKey) ||
        info.description.toLowerCase().includes(searchKey)
      );
    });

    if (results.length === 0) {
      p.note(`${t.not_found} "${query}".`, "X");
      p.outro(color.gray(t.try_again));
      return;
    }

    const formattedResults = results
      .map(([key, info]) => `${color.cyan(key)} — ${info.description}`)
      .join("\n");

    const noteTitle = query
      ? `${t.found_matches}: ${results.length}`
      : `${t.local_themes_found || "Themes"}: ${results.length}`;

    p.note(formattedResults, noteTitle);
    p.outro(color.green(t.search_outro));
  });

cli
  .command("install <theme-id>", "Download and apply a theme")
  .action(async (themeId) => {
    const t = await getLangPack();
    p.intro(color.bgMagenta(color.black(t.intro_install)));

    const s = p.spinner();
    s.start(t.check_registry);
    const registry = await fetchRegistry();

    if (!registry) {
      s.stop(color.red("Error!"));
      p.cancel(t.network_err);
      process.exit(1);
    }

    const target = registry[themeId];
    if (!target) {
      s.stop(color.red("Error!"));
      p.cancel(`${t.theme_not_registered} ${color.yellow(themeId)}`);
      process.exit(1);
    }
    s.stop(
      `${t.theme_found}: ${color.green(target.name)} ${t.by_author} ${color.yellow(target.author)}`,
    );

    const confirm = await p.confirm({
      message: `${t.confirm_msg}\n${color.gray(`(${target.description})`)}`,
      initialValue: true,
    });

    if (p.isCancel(confirm) || !confirm) {
      p.cancel(t.cancel_msg);
      process.exit(0);
    }

    const localThemePath = path.join(THEMES_DIR, target.author, target.name);

    s.start(t.clone_start);
    try {
      if (await fs.pathExists(localThemePath)) {
        await fs.remove(localThemePath);
      }

      const cleanRepoUrl = target.repo.endsWith(".git")
        ? target.repo
        : `${target.repo}.git`;

      execSync(`git clone --depth 1 ${cleanRepoUrl} ${localThemePath}`, {
        stdio: "ignore",
      });
      s.stop(color.green(t.clone_ok));
    } catch (err) {
      s.stop(color.red(t.clone_err));
      process.exit(1);
    }

    const tomlPath = path.join(localThemePath, "theme.toml");
    if (!(await fs.pathExists(tomlPath))) {
      p.cancel(t.manifest_err);
      process.exit(1);
    }

    const config = parse(await fs.readFile(tomlPath, "utf-8"));

    s.start(t.links_start);
    try {
      const backupSessionDir = path.join(
        THEMES_DIR,
        "backups",
        `${config.name}-${Date.now()}`,
      );
      const backupMeta = {};
      let hasBackup = false;

      for (const [src, dest] of Object.entries(config.mapping)) {
        const fullSrcPath = path.join(localThemePath, src);
        const fullDestPath = expandHome(dest);

        if (await fs.pathExists(fullDestPath)) {
          const lstat = await fs.lstat(fullDestPath);
          const folderName = path.basename(fullDestPath);

          if (!lstat.isSymbolicLink()) {
            await fs.ensureDir(backupSessionDir);
            const backupPath = path.join(backupSessionDir, folderName);

            await fs.move(fullDestPath, backupPath);
            backupMeta[folderName] = {
              type: "dir",
              originalPath: fullDestPath,
            };
            hasBackup = true;
          } else {
            await fs.ensureDir(backupSessionDir);
            const linkTarget = await fs.readlink(fullDestPath);

            backupMeta[folderName] = {
              type: "symlink",
              originalPath: fullDestPath,
              pointsTo: linkTarget,
            };
            hasBackup = true;

            await fs.remove(fullDestPath);
          }
        }

        await fs.ensureDir(path.dirname(fullDestPath));
        await fs.ensureSymlink(fullSrcPath, fullDestPath);
      }

      if (hasBackup) {
        await fs.writeJson(
          path.join(backupSessionDir, "meta.json"),
          backupMeta,
        );
      }

      s.stop(color.green(t.links_ok));
    } catch (err) {
      s.stop(color.red(t.links_err));
      console.error(err);
      process.exit(1);
    }

    if (config.hooks && config.hooks.post_install) {
      p.log.info(color.blue(t.hooks_start));
      try {
        execSync(config.hooks.post_install, {
          cwd: os.homedir(),
          stdio: "inherit",
        });
        p.log.success(color.green(t.hooks_ok));
      } catch (err) {
        p.log.warn(color.yellow(t.hooks_warn));
      }
    }

    p.outro(color.bgGreen(color.black(t.outro_done)));
  });

cli
  .command("rollback", "Rollback to a previous configuration checkpoint")
  .action(async () => {
    const t = await getLangPack();
    p.intro(color.bgYellow(color.black(t.intro_rollback)));

    const backupsDir = path.join(THEMES_DIR, "backups");

    if (!(await fs.pathExists(backupsDir))) {
      p.note(t.no_backups, "X");
      return;
    }

    const folders = await fs.readdir(backupsDir);
    const backupOptions = [];

    for (const folder of folders) {
      const folderPath = path.join(backupsDir, folder);
      const stat = await fs.stat(folderPath);
      if (!stat.isDirectory()) continue;

      const metaPath = path.join(folderPath, "meta.json");
      if (!(await fs.pathExists(metaPath))) continue;

      const lastDash = folder.lastIndexOf("-");
      const themeName = folder.slice(0, lastDash);
      const timestamp = parseInt(folder.slice(lastDash + 1), 10);

      const dateStr = !isNaN(timestamp)
        ? new Date(timestamp).toLocaleString()
        : "Unknown date";

      backupOptions.push({
        value: folder,
        label: `${color.cyan(themeName)} — ${color.gray(dateStr)}`,
        timestamp: timestamp || 0,
      });
    }

    backupOptions.sort((a, b) => b.timestamp - a.timestamp);

    if (backupOptions.length === 0) {
      p.note(t.no_backups, "X");
      return;
    }

    const selectedBackup = await p.select({
      message: t.select_backup,
      options: backupOptions,
    });

    if (p.isCancel(selectedBackup)) {
      process.exit(0);
    }

    const s = p.spinner();
    s.start(t.rollback_start);

    try {
      const targetBackupDir = path.join(backupsDir, selectedBackup);
      const meta = await fs.readJson(path.join(targetBackupDir, "meta.json"));

      for (const [folderName, data] of Object.entries(meta)) {
        const isOldFormat = typeof data === "string";
        const originalPath = isOldFormat ? data : data.originalPath;
        const type = isOldFormat ? "dir" : data.type;

        if (await fs.pathExists(originalPath)) {
          await fs.remove(originalPath);
        }

        if (type === "symlink") {
          await fs.ensureDir(path.dirname(originalPath));
          await fs.ensureSymlink(data.pointsTo, originalPath);
        } else {
          const backupItemPath = path.join(targetBackupDir, folderName);
          if (await fs.pathExists(backupItemPath)) {
            await fs.move(backupItemPath, originalPath);
          }
        }
      }

      await fs.remove(targetBackupDir);
      s.stop(color.green(t.rollback_ok));
    } catch (err) {
      s.stop(color.red(t.rollback_err));
      console.error(err);
      process.exit(1);
    }

    p.outro(color.bgGreen(color.black(" ✔ Done! ")));
  });

cli.command("list", "List all locally downloaded themes").action(async () => {
  const t = await getLangPack();
  p.intro(color.bgBlue(color.black(t.intro_list)));

  if (!(await fs.pathExists(THEMES_DIR))) {
    p.note(t.no_local_themes, "X");
    return;
  }

  const authors = await fs.readdir(THEMES_DIR);
  const localThemes = [];

  for (const author of authors) {
    if (author === "backups" || author === "config.json") continue;

    const authorPath = path.join(THEMES_DIR, author);
    const authorStat = await fs.stat(authorPath);
    if (!authorStat.isDirectory()) continue;

    const themes = await fs.readdir(authorPath);
    for (const theme of themes) {
      const themePath = path.join(authorPath, theme);
      const tomlPath = path.join(themePath, "theme.toml");

      if (await fs.pathExists(tomlPath)) {
        try {
          const parsed = parse(await fs.readFile(tomlPath, "utf-8"));
          localThemes.push(
            `${color.yellow(author)}/${color.cyan(theme)} — ${color.gray(parsed.description || "")}`,
          );
        } catch (e) {
          localThemes.push(
            `${color.yellow(author)}/${color.cyan(theme)} — ${color.red("Malformed theme.toml")}`,
          );
        }
      }
    }
  }

  if (localThemes.length === 0) {
    p.note(t.no_local_themes, "i");
    return;
  }

  p.note(
    localThemes.join("\n"),
    `${t.local_themes_found}: ${localThemes.length}`,
  );
  p.outro(
    color.green(" Use 'hyprthemer install <author/theme>' to apply any."),
  );
});

cli
  .command("init", "Initialize a new theme template in the current directory")
  .action(async () => {
    const t = await getLangPack();
    p.intro(color.bgWhite(color.black(t.intro_init)));

    const targetToml = path.join(process.cwd(), "theme.toml");

    if (await fs.pathExists(targetToml)) {
      p.cancel(t.init_exists);
      process.exit(1);
    }

    const name = await p.text({
      message: t.init_name_prompt,
      placeholder: "my-awesome-theme",
      validate: (val) => (!val ? "Name cannot be empty" : undefined),
    });

    if (p.isCancel(name)) process.exit(0);

    const description = await p.text({
      message: t.init_desc_prompt,
      placeholder: "Clean and minimal style",
      initialValue: "A beautiful theme for Hyprland",
    });

    if (p.isCancel(description)) process.exit(0);

    const tomlTemplate = `[theme]
name = "${name}"
author = "${os.userInfo().username}"
description = "${description}"

# Map files inside your repository to target destinations on the system
[mapping]
# "waybar" = "~/.config/waybar"
# "hypr/hyprland.conf" = "~/.config/hypr/hyprland.conf"

[hooks]
# Commands executed after symlinks are successfully created
post_install = "hyprctl reload"
`;

    try {
      await fs.writeFile(targetToml, tomlTemplate, "utf-8");
      p.outro(color.green(t.init_ok));
    } catch (err) {
      console.error(err);
      p.cancel("Error writing theme.toml");
      process.exit(1);
    }
  });

cli.help();
cli.parse();
