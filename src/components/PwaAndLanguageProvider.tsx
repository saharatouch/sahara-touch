"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { AppLang, translateTextAuto } from "@/lib/auto-translate";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface PwaLanguageContextType {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  canInstall: boolean;
  installApp: () => Promise<void>;
  isTranslating: boolean;
}

const PwaLanguageContext = createContext<PwaLanguageContextType>({
  lang: "en",
  setLang: () => {},
  canInstall: false,
  installApp: async () => {},
  isTranslating: false,
});

export function usePwaLanguage() {
  return useContext(PwaLanguageContext);
}

const LANG_STORAGE_KEY = "sahara_touch_lang";

export default function PwaAndLanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [lang, setLangState] = useState<AppLang>("en");
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);

  // 1. تسجيل Service Worker + التقاط حدث تثبيت الـ App
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  // 2. قراءة اللغة المحفوظة عند الفتح
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as AppLang | null;
      if (saved === "en" || saved === "fr" || saved === "ar") {
        setLangState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  // 3. تحديث lang و dir على <html> + ترجمة تلقائية عند اختيار "ar"
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }

    if (lang !== "ar") return;

    let cancelled = false;
    const processedNodes = new WeakSet<Node>();

    async function translateElementText(node: Text) {
      if (cancelled || processedNodes.has(node)) return;
      const parent = node.parentElement;
      if (!parent) return;

      const tag = parent.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "CODE" || tag === "PRE") {
        return;
      }

      const original = node.nodeValue;
      if (!original || !original.trim()) return;

      processedNodes.add(node);
      const translated = await translateTextAuto(original, "ar");
      if (!cancelled && translated !== original && node.nodeValue === original) {
        node.nodeValue = translated;
      }
    }

    async function scanRoot(root: Node) {
      setIsTranslating(true);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      let current = walker.nextNode();
      while (current) {
        textNodes.push(current as Text);
        current = walker.nextNode();
      }

      for (const textNode of textNodes) {
        if (cancelled) break;
        await translateElementText(textNode);
      }

      if (!cancelled) {
        setIsTranslating(false);
      }
    }

    scanRoot(document.body);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((added) => {
          if (added.nodeType === Node.TEXT_NODE) {
            translateElementText(added as Text);
          } else if (added.nodeType === Node.ELEMENT_NODE) {
            scanRoot(added);
          }
        });
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [lang]);

  function setLang(nextLang: AppLang) {
    setLangState(nextLang);
    if (nextLang !== "ar") {
      // إعادة تحميل خفيفة باش ترجع النصوص الأصلية بلا ترجمة
      window.location.reload();
    }
  }

  async function installApp() {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  }

  return (
    <PwaLanguageContext.Provider
      value={{
        lang,
        setLang,
        canInstall: Boolean(deferredPrompt),
        installApp,
        isTranslating,
      }}
    >
      {children}
    </PwaLanguageContext.Provider>
  );
}