# AGENTS

- Landing i18n (src/i18n/landing/LandingLang.tsx): the default language is a constant, never the browser locale; the saved language is written only on an explicit pick; the provider restores `<html lang/dir>` to the default on unmount. Why: the app interior is single-language and must not inherit the landing page's direction.
