# Turchyn cross assignment 7

React Native / Expo mobile app optimized for performance. This version continues assignment 6 and adds visible animation, render optimization and bundle/dependency analysis.

## LMS approach

Обираю підхід №1: задовольнитися першою отриманою оцінкою, якщо вона вища за прохідний бал.

## What was optimized

### 1. Analysis

The app has three areas that can affect performance:

- API event cards on the Home screen are rendered inside `FlatList` and may re-render often during search, refresh and cart updates.
- Cart rows update when quantity changes and are good candidates for isolated rendering.
- Date formatting can be done without heavy dependencies such as `moment`.

### 2. Animation

Animation is implemented with React Native `LayoutAnimation`.

Files:

- `src/components/ApiEventCard.jsx`
- `src/components/CartItem.jsx`

Visible checks:

- On Home, press **More** on an event card. The description opens/closes with a layout animation.
- In Cart, press **Info** on a cart row. Extra information opens/closes with a layout animation.

### 3. Render optimization

Implemented optimizations:

- `ApiEventCard` is wrapped in `React.memo`.
- `CartItem` is wrapped in `React.memo`.
- `HomeScreen` uses `useMemo` for filtering API events.
- `HomeScreen` uses `useCallback` for `renderItem`, `keyExtractor`, refresh and navigation handlers.
- `CartScreen` uses `useMemo` for summary values and `useCallback` for Redux actions.
- Development render logs are enabled through `src/constants/performance.js`.

To check render logs, open Metro/Expo logs and interact with Home or Cart. You will see lines like:

```text
ApiEventCard render: Event title
CartItem render: 12
```

### 4. Bundle/dependency cleanup

The project does not use `moment` or `lodash`. Instead, event dates are formatted with native `Intl.DateTimeFormat` in:

```text
src/utils/dateFormatter.js
```

This keeps the app lighter and avoids adding heavy utility/date dependencies. The audit result is saved in:

```text
reports/bundle-analysis.txt
```

Run the audit:

```bash
npm run perf:bundle
```

## Screenshots for README

Add real screenshots after running the app:

- `screenshots/assignment7-animation-before.png`
- `screenshots/assignment7-animation-after.png`
- `screenshots/assignment7-render-logs.png`
- `screenshots/assignment7-bundle-analysis.png`

Placeholder images are included, but for LMS it is better to replace them with real screenshots from your phone and terminal.

## How to run

```bash
npm install --legacy-peer-deps --no-audit --no-fund
npx expo start -c
```

If Expo asks to fix versions:

```bash
npx expo install --fix
npx expo start -c
```

## What to test before submission

1. Home loads API events.
2. Press **More** on an event card and check animation.
3. Press **Add** on event cards.
4. Open Cart and check that Redux cart items are visible.
5. Press **Info** on cart item and check animation.
6. Press `+`, `-`, `Remove`, `Clear cart`.
7. Open Settings and switch theme from Context API.
8. Rotate the phone to horizontal orientation and check adaptive layout.
9. Run `npm run perf:bundle` and screenshot the terminal report.

## Structure

```text
src/
  components/
    ApiEventCard.jsx      # React.memo + LayoutAnimation
    CartItem.jsx          # React.memo + LayoutAnimation
  constants/
    performance.js        # animation duration and render log flag
  utils/
    dateFormatter.js      # native Intl replacement for heavy date library
  screens/
    HomeScreen.jsx        # useMemo/useCallback optimization
    CartScreen.jsx        # useMemo/useCallback optimization
reports/
  bundle-audit.js
  bundle-analysis.txt
```

## Submission archive

Archive name:

```text
Turchyn_cross_assignment_7.zip
```

Do not include:

```text
node_modules
.expo
package-lock.json
```
# Turchyn_cross_assignment_7
