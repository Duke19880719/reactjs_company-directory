系統名稱：公司通訊錄 (Company Directory)

本系統是一個基於 Web 的單頁應用程式（SPA），其核心目標是提供一個**員工聯絡資訊的創建（Create）、讀取（Read）和刪除（Delete）**功能。

## 💻 一、 核心技術堆疊與架構

| 分類     | 技術/函式庫                        | 說明 |

| 前端框架 | React (搭配 Vite)                  | 應用程式的基礎，實現組件化開發，提高程式碼的重用性與維護性。 |

| 路由系統 | React Router DOM (BrowserRouter)   | 用於定義和管理應用程式的導航結構，使頁面切換無需重新載入，實現單頁應用程式（SPA）的體驗。 

| 狀態管理 | React Context API                  | 用於建立全局狀態 (user 列表、is_loading)，集中管理資料和 CRUD 操作函數，避免 props 逐層傳遞（Prop Drilling）。 

| 資料來源 | JSONPlaceholder (Mock API)         | 作為後端資料的模擬來源，用於初始資料讀取和模擬網路請求。 |

| 性能優化 | useMemo                            | 用於緩存搜尋結果的計算，避免在不相關的狀態變動時重複執行複雜的過濾邏輯。 

| 動畫/互動| GSAP (GreenSock Animation Platform)| 用於實現首頁中「印章轉化為資訊卡片」的複雜且高質量的 morph 動畫效果。 

## ⚙️ 二、 React.js 技術實作細節與設計模式

### 1. 導航與單頁應用 (SPA) 實現

* **BrowserRouter:** 應用程式的頂層元件使用 `BrowserRouter` 進行包裝，實現基於瀏覽器歷史 API 的路由。

* **Routes & Route:** 定義了兩個主要的路由路徑：
    * `/`: 系統的入口首頁 (`Home` 元件)。
    * `/CRUD_Employee_Contact_Information`: 員工通訊錄管理頁面 (`AppContext` 元件)。

* **Link:** 在頁面中（如 `AppContext` 內）使用 `Link` 元件來進行聲明式導航，實現無縫的頁面切換。


### 2. 集中式狀態管理與 API 模擬 (核心)

* **Provider/Hook 模型 (UserProvider / UserData)：**
    * `UserProvider` 內使用 `useState` 鉤子來維護核心狀態（`user` 陣列、`is_loading`）。這個狀態陣列即為前端模擬的資料庫內容。
    * 使用 `useContext` 通過 `UserData` Hook 暴露狀態和操作函數，供所有子元件直接使用。

* **資料獲取 (useEffect)：**
    * `useEffect` 鉤子在元件首次掛載時異步調用外部 API 獲取初始資料，並使用 `setuser` 建立初始狀態。

* **CRUD 邏輯抽象（模擬資料變動）：**
    * `add_func` 和 `delete_func` 函數包含了 `fetch` 網路請求（模擬網路操作）。
    * **關鍵的狀態模擬：** 這些函數在收到網路響應後，會**直接調用 `setuser` 來更新前端的 `user` 狀態**，例如：
        * 新增時，手動生成 ID 並將新資料添加到陣列。
        * 刪除時，過濾掉被刪除的項目。
    * 這確保了使用者界面的即時響應，同時展示了 React 在處理非真實後端時如何使用 `useState` 來模擬資料持久化的行為。


### 3. 性能優化

* **useMemo 應用：** 在 `ListCard` 元件中，使用 `useMemo` 來緩存員工列表的過濾結果 (`filteredUsers`)。只有當搜尋詞 (`search_word`) 或原始資料 (`user`) 發生變化時，才會重新計算過濾後的列表，有效避免了不必要的昂貴計算。

**useCallback 應用：** 在 `Home.jsx` 中，使用 `useCallback` 鉤子確保 Ref 收集函數 (`staffItemRefCallback`) 的實例在元件重新渲染時保持穩定，**防止不必要的動畫或效果重新初始化**，提高了性能和穩定性。


## 📊 三、 核心功能描述

### 1. 系統入口 (Home Page)

* **功能特色：** 系統首頁被設計為一個高度互動的動畫，而非靜態頁面。
* **動畫與互動：** 點擊模擬日式印章（Hanko）後，GSAP 驅動複雜的 Morph 動畫，印章轉化為包含公司資訊的卡片。
* **導航：** 卡片展開後，點擊將導航至通訊錄管理頁面。

### 2. 員工通訊錄管理 (CRUD 頁面)

* **資料呈現：** 採用 Neo-Brutalism 視覺風格的卡片網格佈局展示員工姓名、Email 和電話。
* **搜尋：** 支援根據姓名進行即時和高性能的篩選。
* **操作：** 提供新增聯絡人表單及卡片上的刪除按鈕，操作邏輯透過 Context API 集中管理，並以 `useState` 模擬資料庫變動。
