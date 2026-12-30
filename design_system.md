---
name: "Чисто и Светло — Design System"
description: "Модерна, ефирна и доверена дизайн система за професионалната почистваща компания „Чисто и Светло“ в България."
---

## Overview

Дизайн системата на „Чисто и Светло“ съчетава усещане за свежест, светлина и европейски професионализъм. Визуалният език е изграден върху просторна, светла основа с меки зелени нюанси и дълбоко доверено синьо, заимствани директно от оригиналното лого на компанията. Подходът е минималистичен и подреден (Corporate / Modern с фини органични акценти) — избягва претрупаните шаблони, за да постави фокуса върху автентичната работа на екипа, ясните услуги и бързото запитване за оферта.

## Colors

Палитрата запазва оригиналната синьо-зелена идентичност на „Чисто и Светло“ (`#184E77` за професионално доверие и `#53A548` за екологична чистота), разширена с меки зеленикаво-бели повърхности за дишаща, светла естетика.

- **Primary (`#00375A` / Brand Blue `#184E77`):** Основен цвят за ключови бутони, заглавни акценти и навигационни действия с висок контраст.
- **Secondary (`#186D16` / Brand Green `#53A548`):** Акцентен екологичен зелен цвят за вторични акценти, етикети за статус и фини илюстративни детайли.
- **Surfaces (`#F6FBF7`, `#FFFFFF`, `#F0F5F1`):** Бели и меки зелени фонове, които създават усещане за чистота, въздух и спокойствие без резки граници.

```yaml
colors:
  brand-blue: "#184E77"
  brand-green: "#53A548"
  brand-blue-soft: "#E8F2FF"
  brand-green-soft: "#EBF6EC"
  primary: "#00375A"
  on-primary: "#FFFFFF"
  primary-container: "#184E77"
  on-primary-container: "#FFFFFF"
  secondary: "#186D16"
  on-secondary: "#FFFFFF"
  secondary-container: "#D9F5D6"
  on-secondary-container: "#0F4D0D"
  tertiary: "#4B2E00"
  on-tertiary: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  background: "#F6FBF7"
  on-background: "#171D1B"
  surface: "#F6FBF7"
  surface-bright: "#FFFFFF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F0F5F1"
  surface-container: "#EAEFEB"
  surface-container-high: "#E4E9E5"
  surface-container-highest: "#DFE4E0"
  on-surface: "#171D1B"
  on-surface-variant: "#42474E"
  outline: "#72777F"
  outline-variant: "#C2C7CF"
  inverse-surface: "#2C322F"
  inverse-on-surface: "#EDF2EE"
```

## Typography

Типографската система използва **Manrope** за заглавия (модерен геометричен гротеск с отлична кирилица и отворени форми) и **Ubuntu** за основен текст и интерфейсни етикети, осигуряващи висока четимост на десктоп и мобилни екрани. **Spline Sans Mono** се използва за телефонни номера и технически означения.

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 58px
    letterSpacing: -1.0px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Manrope"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Ubuntu"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Ubuntu"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Ubuntu"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Интерфейсът използва **Fixed-Max-Width Grid** (`1280px` контейнер в рамките на `1440px` десктоп) и **Fluid Grid** за мобилни устройства (`390px`), базирани на стриктна `8px` стъпка. Десктоп подредбата използва Bento-grid композиция за услугите и просторни вертикални отстояния между секциите, докато мобилната версия преминава в едноколонна подредба с фиксирана долна навигационна лента за бърз достъп.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Йерархията се постига чрез комбинация от тонални слоеве (`surface` -> `surface-container-low` -> `surface-container-lowest`) и меки, дифузни сенки с ниска непрозрачност (`0 12px 32px -8px rgba(24, 78, 119, 0.08)`), както и деликатни граници (`outline-variant` с ниска плътност). Няма тежки черни сенки или агресивни контури.

## Shapes

Закръглените ъгли придават мекота и достъпност. Бутоните и полетата за въвеждане използват заоблени форми, а Bento картите и галериите използват по-големи радиуси (`20px`–`28px`), хармонизиращи с плавните линии на логото.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Анимациите са дискретни и прецизни — промени в цвета и леко повдигане при посочване (`transform`, `opacity`). Всички преходи зачитат `prefers-reduced-motion` и не предизвикват пренареждане на елементи.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Тон:** Топъл, професионален, директен и грижовен на естествен български език. Избягва клишета и празни обещания.
- **Точност на фактите:** Използват се единствено реалните данни на компанията (17 години опит в Англия, обслужвани градове София, Благоевград, Банско, Перник, Дупница и Югозападен регион, телефон `0879 209 054`, имейл `chistoisvetlo.bg@gmail.com`, адрес `ул. Христо Силянов 7, гр. Благоевград, 2700`). Не се измислят цени, статистики или фалшиви отзиви — там, където липсват оригинални данни или снимки, се поставят ясни и елегантни маркери за попълване.
- **Бутони и действия:** Ясни глаголни фрази („Поискай оферта“, „Разгледай услугите“, „Изпрати запитване“, „Обади се“).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
