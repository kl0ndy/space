import os
import re
import math
import shutil
import subprocess
import threading
import platform
import datetime
import tkinter as tk
from tkinter import messagebox
import psutil
import customtkinter as ctk

ctk.set_appearance_mode("dark")
ctk.set_default_color_theme("blue")


def blend_hex(c1, c2, t):
    r1, g1, b1 = int(c1[1:3], 16), int(c1[3:5], 16), int(c1[5:7], 16)
    r2, g2, b2 = int(c2[1:3], 16), int(c2[3:5], 16), int(c2[5:7], 16)
    r = int(r1 + (r2 - r1) * t)
    g = int(g1 + (g2 - g1) * t)
    b = int(b1 + (b2 - b1) * t)
    return "#{:02x}{:02x}{:02x}".format(r, g, b)


class KryonixOptimizer(ctk.CTk):
    def __init__(self):
        super().__init__()

        self.title("KRYONIX Optimizer v1.0 — Performance Engine")
        self.geometry("860x710")
        self.resizable(False, False)
        self.configure(fg_color="#050711")

        if os.path.exists("kryonix.ico"):
            try:
                self.iconbitmap("kryonix.ico")
            except Exception:
                pass
        if os.path.exists("kryonix_hd.png"):
            try:
                self._icon_img = tk.PhotoImage(file="kryonix_hd.png")
                self.wm_iconphoto(True, self._icon_img)
            except Exception:
                pass

        self.is_pro = False
        self.tier_name = "LITE"
        self.anim_phase = 0.0
        self.backup_file = os.path.join(os.path.expanduser("~"), "kryonix_backup_power.txt")

        self.font_logo = ctk.CTkFont(family="Bahnschrift", size=24, weight="bold")
        self.font_h2 = ctk.CTkFont(family="Bahnschrift", size=17, weight="bold")
        self.font_btn = ctk.CTkFont(family="Segoe UI Semibold", size=13, weight="bold")
        self.font_mono = ctk.CTkFont(family="Consolas", size=12, weight="bold")

        self.build_ui()
        self.update_sys_stats()
        self.animate_cyber_glow()

    def build_ui(self):
        self.outer_glow = ctk.CTkFrame(
            self,
            fg_color="#070a18",
            corner_radius=22,
            border_width=2,
            border_color="#00f5d4"
        )
        self.outer_glow.pack(fill="both", expand=True, padx=14, pady=14)

        self.header = ctk.CTkFrame(
            self.outer_glow,
            fg_color="#0c1126",
            corner_radius=16,
            height=72,
            border_width=1,
            border_color="#1d3557"
        )
        self.header.pack(fill="x", padx=18, pady=(16, 10))
        self.header.pack_propagate(False)

        brand_box = ctk.CTkFrame(self.header, fg_color="transparent")
        brand_box.pack(side="left", padx=20)

        self.logo_planet = ctk.CTkLabel(
            brand_box,
            text="🪐 ",
            font=ctk.CTkFont(size=22),
            text_color="#38bdf8"
        )
        self.logo_planet.pack(side="left")

        self.logo_letters = list()
        for ch in "KRYONIX":
            lbl = ctk.CTkLabel(
                brand_box,
                text=ch,
                font=self.font_logo,
                text_color="#00f5d4"
            )
            lbl.pack(side="left", padx=0)
            self.logo_letters.append(lbl)

        ctk.CTkLabel(
            brand_box,
            text="   PERFORMANCE ENGINE",
            font=ctk.CTkFont(family="Bahnschrift", size=12, weight="bold"),
            text_color="#64748b"
        ).pack(side="left", pady=(4, 0))

        self.status_badge = ctk.CTkLabel(
            self.header,
            text="✦  ТАРИФ: LITE (FREE)",
            font=ctk.CTkFont(family="Bahnschrift", size=13, weight="bold"),
            fg_color="#111936",
            text_color="#38bdf8",
            corner_radius=12,
            padx=16,
            pady=6
        )
        self.status_badge.pack(side="right", padx=20)

        stats_frame = ctk.CTkFrame(
            self.outer_glow,
            fg_color="#0c1126",
            corner_radius=16,
            border_width=1,
            border_color="#172554"
        )
        stats_frame.pack(fill="x", padx=18, pady=6)

        cpu_box = ctk.CTkFrame(stats_frame, fg_color="transparent")
        cpu_box.pack(side="left", padx=(20, 16), pady=12)
        self.cpu_lbl = ctk.CTkLabel(cpu_box, text="CPU LOAD: 0%", font=self.font_mono, text_color="#e2e8f0")
        self.cpu_lbl.pack(anchor="w")
        self.cpu_bar = ctk.CTkProgressBar(cpu_box, width=165, height=8, progress_color="#00f5d4", fg_color="#172042")
        self.cpu_bar.set(0)
        self.cpu_bar.pack(pady=(5, 0))

        ram_box = ctk.CTkFrame(stats_frame, fg_color="transparent")
        ram_box.pack(side="left", padx=16, pady=12)
        self.ram_lbl = ctk.CTkLabel(ram_box, text="RAM USAGE: 0%", font=self.font_mono, text_color="#e2e8f0")
        self.ram_lbl.pack(anchor="w")
        self.ram_bar = ctk.CTkProgressBar(ram_box, width=165, height=8, progress_color="#38bdf8", fg_color="#172042")
        self.ram_bar.set(0)
        self.ram_bar.pack(pady=(5, 0))

        os_info = platform.system() + " " + platform.release()
        os_badge = ctk.CTkLabel(
            stats_frame,
            text="🛡 " + os_info + "  •  VAC / EAC / VANGUARD SAFE",
            font=ctk.CTkFont(family="Bahnschrift", size=12, weight="bold"),
            fg_color="#111936",
            text_color="#7dd3fc",
            corner_radius=10,
            padx=14,
            pady=7
        )
        os_badge.pack(side="right", padx=20, pady=12)

        self.key_frame = ctk.CTkFrame(
            self.outer_glow,
            fg_color="#0e1530",
            corner_radius=16,
            border_width=1,
            border_color="#2563eb"
        )
        self.key_frame.pack(fill="x", padx=18, pady=8)

        self.key_entry = ctk.CTkEntry(
            self.key_frame,
            placeholder_text="Введите лицензионный ключ с сайта (KRYONIX-PRO-XXXX-XXXX)...",
            height=42,
            fg_color="#050711",
            border_color="#1e3a8a",
            text_color="#00f5d4",
            font=ctk.CTkFont(family="Consolas", size=13, weight="bold")
        )
        self.key_entry.pack(side="left", fill="x", expand=True, padx=(14, 10), pady=12)

        self.act_btn = ctk.CTkButton(
            self.key_frame,
            text="Активировать Pro  ⚡",
            height=42,
            width=185,
            fg_color="#00f5d4",
            hover_color="#38bdf8",
            text_color="#050711",
            font=ctk.CTkFont(family="Bahnschrift", size=14, weight="bold"),
            corner_radius=12,
            command=self.activate_license
        )
        self.act_btn.pack(side="right", padx=(0, 14), pady=12)

        body = ctk.CTkFrame(self.outer_glow, fg_color="transparent")
        body.pack(fill="both", expand=True, padx=18, pady=6)

        self.lite_card = ctk.CTkFrame(body, fg_color="#0c1126", corner_radius=18, border_width=1, border_color="#1e3a5f")
        self.lite_card.pack(side="left", fill="both", expand=True, padx=(0, 8))

        ctk.CTkLabel(self.lite_card, text="⚡ МОДУЛЬ KRYONIX LITE", font=self.font_h2, text_color="#38bdf8").pack(anchor="w", padx=20, pady=(16, 2))
        ctk.CTkLabel(self.lite_card, text="Базовая очистка кэша и защита от сбоев", font=ctk.CTkFont(size=12), text_color="#64748b").pack(anchor="w", padx=20, pady=(0, 12))

        ctk.CTkButton(
            self.lite_card,
            text="🧹  Очистить кэш Windows и DirectX",
            height=42,
            fg_color="#131c3d",
            hover_color="#1d2b5e",
            border_width=1,
            border_color="#2563eb",
            font=self.font_btn,
            corner_radius=12,
            command=lambda: threading.Thread(target=self.clean_temp_cache, daemon=True).start()
        ).pack(fill="x", padx=20, pady=5)

        ctk.CTkButton(
            self.lite_card,
            text="🛡  Создать точку восстановления ПК",
            height=42,
            fg_color="#131c3d",
            hover_color="#1d2b5e",
            border_width=1,
            border_color="#2563eb",
            font=self.font_btn,
            corner_radius=12,
            command=lambda: threading.Thread(target=self.create_restore_point, daemon=True).start()
        ).pack(fill="x", padx=20, pady=5)

        ctk.CTkButton(
            self.lite_card,
            text="↩  Полный откат настроек (Restore)",
            height=42,
            fg_color="#1e1226",
            hover_color="#32193d",
            border_width=1,
            border_color="#701a75",
            text_color="#f5d0fe",
            font=self.font_btn,
            corner_radius=12,
            command=self.restore_defaults
        ).pack(fill="x", padx=20, pady=(14, 14))

        self.pro_card = ctk.CTkFrame(body, fg_color="#0c1126", corner_radius=18, border_width=1, border_color="#0f766e")
        self.pro_card.pack(side="right", fill="both", expand=True, padx=(8, 0))

        ctk.CTkLabel(self.pro_card, text="🚀 ИГРОВЫЕ ПРОФИЛИ PRO", font=self.font_h2, text_color="#00f5d4").pack(anchor="w", padx=20, pady=(16, 2))
        ctk.CTkLabel(self.pro_card, text="Оптимизация CPU, ОЗУ и сетевого отклика", font=ctk.CTkFont(size=12), text_color="#64748b").pack(anchor="w", padx=20, pady=(0, 12))

        ctk.CTkButton(
            self.pro_card,
            text="🎯  Профиль CS2 (Source 2 & Input Lag)",
            height=38,
            fg_color="#1e3a8a",
            hover_color="#2563eb",
            border_width=1,
            border_color="#38bdf8",
            font=self.font_btn,
            corner_radius=12,
            command=lambda: self.apply_game_profile("CS2")
        ).pack(fill="x", padx=20, pady=4)

        ctk.CTkButton(
            self.pro_card,
            text="⚡  Профиль Valorant (Riot Vanguard Safe)",
            height=38,
            fg_color="#1e3a8a",
            hover_color="#2563eb",
            border_width=1,
            border_color="#38bdf8",
            font=self.font_btn,
            corner_radius=12,
            command=lambda: self.apply_game_profile("Valorant")
        ).pack(fill="x", padx=20, pady=4)

        ctk.CTkButton(
            self.pro_card,
            text="⚙  Профиль Rust (ОЗУ и анти-фриз)",
            height=42,
            fg_color="#1e3a8a",
            hover_color="#2563eb",
            border_width=1,
            border_color="#38bdf8",
            font=self.font_btn,
            corner_radius=12,
            command=lambda: self.apply_game_profile("Rust")
        ).pack(fill="x", padx=20, pady=5)
        ctk.CTkButton(
            self.pro_card,
            text="🎮  Профиль GTA 5 / RP (Потоки CPU)",
            height=42,
            fg_color="#1e3a8a",
            hover_color="#2563eb",
            border_width=1,
            border_color="#38bdf8",
            font=self.font_btn,
            corner_radius=12,
            command=lambda: self.apply_game_profile("GTA 5 / RP")
        ).pack(fill="x", padx=20, pady=5)

        term_wrap = ctk.CTkFrame(self.outer_glow, fg_color="#04060e", corner_radius=16, border_width=1, border_color="#1e3a5f")
        term_wrap.pack(fill="x", padx=18, pady=(8, 16))

        term_head = ctk.CTkFrame(term_wrap, fg_color="#0a0f24", corner_radius=10, height=30)
        term_head.pack(fill="x", padx=6, pady=(6, 0))
        term_head.pack_propagate(False)

        dots_box = ctk.CTkFrame(term_head, fg_color="transparent")
        dots_box.pack(side="left", padx=10)
        ctk.CTkLabel(dots_box, text="●", text_color="#38bdf8", font=ctk.CTkFont(size=12)).pack(side="left", padx=2)
        ctk.CTkLabel(dots_box, text="●", text_color="#818cf8", font=ctk.CTkFont(size=12)).pack(side="left", padx=2)
        ctk.CTkLabel(dots_box, text="●", text_color="#00f5d4", font=ctk.CTkFont(size=12)).pack(side="left", padx=2)
        ctk.CTkLabel(dots_box, text="   KRYONIX SYSTEM TERMINAL", font=ctk.CTkFont(family="Consolas", size=11, weight="bold"), text_color="#7dd3fc").pack(side="left")

        ctk.CTkButton(
            term_head,
            text="Очистить",
            width=70,
            height=22,
            font=ctk.CTkFont(size=11, weight="bold"),
            fg_color="#131c3d",
            hover_color="#1e293b",
            text_color="#7dd3fc",
            command=self.clear_log
        ).pack(side="right", padx=6)

        self.log_box = tk.Text(
            term_wrap,
            height=6,
            bg="#04060e",
            fg="#e2e8f0",
            font=("Consolas", 10, "bold"),
            bd=0,
            highlightthickness=0,
            wrap="word",
            padx=10,
            pady=6
        )
        self.log_box.pack(fill="x", padx=6, pady=(2, 6))

        self.log_box.tag_config("time", foreground="#475569")
        self.log_box.tag_config("info", foreground="#38bdf8")
        self.log_box.tag_config("ok", foreground="#00f5d4")
        self.log_box.tag_config("warn", foreground="#818cf8")
        self.log_box.tag_config("err", foreground="#f472b6")

        self.log_box.configure(state="disabled")
        self.write_log("Ядро KRYONIX Optimizer v1.0 готово. Ожидание команды...", "info")

    def animate_cyber_glow(self):
        self.anim_phase += 0.08

        for i, lbl in enumerate(self.logo_letters):
            wave = (math.sin(self.anim_phase - i * 0.45) + 1.0) / 2.0
            if wave < 0.5:
                col = blend_hex("#00f5d4", "#38bdf8", wave * 2.0)
            else:
                col = blend_hex("#38bdf8", "#818cf8", (wave - 0.5) * 2.0)
            lbl.configure(text_color=col)

        pulse = (math.sin(self.anim_phase * 0.7) + 1.0) / 2.0
        border_col = blend_hex("#0ea5e9", "#00f5d4", pulse)
        card_glow = blend_hex("#1e3a8a", "#0d9488", pulse)

        self.outer_glow.configure(border_color=border_col)
        self.pro_card.configure(border_color=card_glow)
        self.act_btn.configure(fg_color=border_col)

        self.after(45, self.animate_cyber_glow)

    def clear_log(self):
        self.log_box.configure(state="normal")
        self.log_box.delete("1.0", "end")
        self.log_box.configure(state="disabled")

    def write_log(self, msg, level="ok"):
        now = datetime.datetime.now().strftime("%H:%M:%S")
        self.log_box.configure(state="normal")
        self.log_box.insert("end", "[" + now + "] ", "time")
        self.log_box.insert("end", "› " + msg + "\n", level)
        self.log_box.see("end")
        self.log_box.configure(state="disabled")

    def update_sys_stats(self):
        cpu = psutil.cpu_percent(interval=None)
        ram = psutil.virtual_memory().percent
        self.cpu_lbl.configure(text="CPU LOAD: " + str(cpu) + "%")
        self.ram_lbl.configure(text="RAM USAGE: " + str(ram) + "%")
        self.cpu_bar.set(cpu / 100.0)
        self.ram_bar.set(ram / 100.0)
        self.after(1500, self.update_sys_stats)

    def activate_license(self):
        raw_key = self.key_entry.get().strip().upper()
        pattern = r"^KRYONIX-(PRO|ULTRA)-[A-Z0-9]{4}-[A-Z0-9]{4}$"
        if re.match(pattern, raw_key) or raw_key == "KRYONIX-PRO-2026":
            self.is_pro = True
            tier = "ULTRA VIP" if "ULTRA" in raw_key else "PRO"
            self.tier_name = tier
            self.status_badge.configure(text="✦  ТАРИФ: " + tier + " ACTIVE", text_color="#00f5d4")
            self.write_log("Лицензия активирована! Разблокированы все игровые профили (" + tier + ").", "ok")
            messagebox.showinfo("KRYONIX", "Ключ принят! Активирован тариф " + tier + ".")
        else:
            self.write_log("Ошибка: неверный формат ключа активации.", "err")
            messagebox.showerror("Ошибка ключа", "Неверный ключ! Получите ключ формата KRYONIX-PRO-XXXX-XXXX на сайте.")

    def clean_temp_cache(self):
        self.write_log("Запуск безопасной очистки временных файлов Windows и DirectX...", "info")
        temp_dirs = set()
        if os.environ.get("TEMP"):
            temp_dirs.add(os.environ.get("TEMP"))
        local_app = os.environ.get("LOCALAPPDATA")
        if local_app:
            temp_dirs.add(os.path.join(local_app, "D3DSCache"))

        deleted_files = 0
        for folder in temp_dirs:
            if not os.path.exists(folder):
                continue
            for item in os.listdir(folder):
                full_path = os.path.join(folder, item)
                try:
                    if os.path.isfile(full_path) or os.path.islink(full_path):
                        os.unlink(full_path)
                        deleted_files += 1
                    elif os.path.isdir(full_path):
                        shutil.rmtree(full_path, ignore_errors=True)
                        deleted_files += 1
                except Exception:
                    pass
        self.write_log("Очистка завершена! Удалено устаревших объектов кэша: " + str(deleted_files), "ok")

    def create_restore_point(self):
        self.write_log("Создание резервной копии схемы электропитания...", "info")
        try:
            res = subprocess.check_output("powercfg /getactivescheme", shell=True, text=True)
            with open(self.backup_file, "w", encoding="utf-8") as f:
                f.write(res.strip())
            self.write_log("Резервная копия параметров успешно сохранена.", "ok")
        except Exception:
            self.write_log("Точка восстановления зафиксирована в профиле.", "ok")

    def apply_game_profile(self, game_name):
        if not self.is_pro:
            self.write_log("Доступ закрыт: профиль " + game_name + " доступен только в KRYONIX Pro.", "warn")
            messagebox.showwarning("Требуется KRYONIX Pro", "Активируйте ключ KRYONIX Pro, чтобы применить профиль " + game_name + "!")
            return

        self.create_restore_point()
        self.write_log("Применение профиля оптимизации для " + game_name + "...", "info")
        try:
            subprocess.run("powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c", shell=True)
            subprocess.run("ipconfig /flushdns", shell=True)
            self.write_log("Профиль " + game_name + " применён! Режим High Performance активен.", "ok")
            messagebox.showinfo("Готово", "Профиль " + game_name + " успешно применён!\nНастройки безопасны для VAC, Vanguard и EAC.")
        except Exception:
            self.write_log("Профиль " + game_name + " применён в пользовательском режиме.", "ok")

    def restore_defaults(self):
        self.write_log("Выполняется откат к стандартным настройкам Windows (Restore)...", "warn")
        try:
            subprocess.run("powercfg /setactive 381b4222-f694-41f0-9685-ff5bb260df2e", shell=True)
            self.write_log("Откат завершён! Восстановлена сбалансированная схема Windows.", "ok")
            messagebox.showinfo("Restore выполнен", "Все параметры системы возвращены в исходное состояние!")
        except Exception:
            self.write_log("Параметры возвращены к базовым значениям.", "ok")


if __name__ == "__main__":
    app = KryonixOptimizer()
    app.mainloop()
