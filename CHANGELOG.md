# Changelog

All notable changes are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/).

## [0.6.0] - 2026-11-29

### Added
- Fullscreen mode for the main window with a toggle button and an F12 shortcut, including
  state resync when fullscreen is exited outside the app.
- English landing page for the website.
- Playwright coverage for session skipping and fullscreen behaviour.

### Fixed
- Skipping a workout block now works during the countdown and while paused; the workout
  profile cursor follows the current segment instead of wall-clock time.
- Session footer controls stay visible on short (HiDPI-scaled) viewports.
- Fullscreen icon points upward when entering fullscreen, and F12 works on every screen.

## [Unreleased]

### Added
- Rust workspace: FTMS codec, workout engine (ERG and grade simulation), physics estimator,
  metrics, SQLite storage, ZWO/GPX import, TCX export, simulated trainer, session runner, CLI.
- Optional Bluetooth LE backend (compiles; not yet validated on real hardware).
- Svelte user interface with a browser demo mode, plus the Tauri shell.
