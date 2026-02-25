"use client";

import { ThemeProvider } from "@/components/theme-provider";

/**
 * Замена стандартному лайауту для работы с темами
 */
export default function MRootLayout({
  // Почему преписка M - в реакте уже существует RootLayout, из за чего происходит конфликт
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark" // Предпочитаю тёмную тему по умолчанию, для большинства пользователей как мне кажется это удобнее чем светлая
        enableSystem
        disableTransitionOnChange
      >
        {children}
      </ThemeProvider>
    </>
  );
}
