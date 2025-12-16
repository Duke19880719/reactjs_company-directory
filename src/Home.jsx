import React, { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";
import { useNavigate } from "react-router-dom";

function HankoCard() {
    const triggerRef = useRef(null);
    const hankoRef = useRef(null);
    const inkRef = useRef(null);
    const cardContentRef = useRef(null);
    const navigate = useNavigate();
    
    // 使用一個 Ref 來存儲員工項目的 DOM 元素陣列
    const staffItemsRef = useRef([]); 
    
    // 用於存儲 GSAP 時間軸的實例
    const tlInstanceRef = useRef(null); 
    
    const [isOpen, setIsOpen] = useState(false);
    // 狀態：標記員工列表 Ref 是否已全部收集完畢
    const [staffRefsReady, setStaffRefsReady] = useState(false); 

    const staffData = [
        { role: "代表取締役", name: "佐藤 健太", email: "kenta@enen.do" },
        { role: "創意總監", name: "田中 美咲", email: "misa@enen.do" },
        { role: "技術總監", name: "山本 拓也", email: "taku@enen.do" },
    ];

    //  useCallback 創建 Ref 收集器
    const staffItemRefCallback = useCallback((el) => {
        // 只有在元素存在且 Ref 陣列中還未包含它時才添加
        if (el && !staffItemsRef.current.includes(el)) {
            staffItemsRef.current.push(el);
        }
        
        // 檢查：如果收集到的元素數量等於資料數量，則標記為準備就緒
        if (!staffRefsReady && staffItemsRef.current.length === staffData.length) {
            // 延遲設置狀態，確保發生在當前渲染週期之後
            setTimeout(() => setStaffRefsReady(true), 0); 
        }
    }, [staffData.length, staffRefsReady]); 


    // 2. 建立動畫時間軸 (僅在 staffRefsReady 為 true 時執行一次)
    useEffect(() => {
        // 只有當所有 Ref 都準備好時才初始化 GSAP
        if (!staffRefsReady) return;
        
        // 檢查所有主要 Ref
        if (!triggerRef.current || !hankoRef.current || !inkRef.current || !cardContentRef.current) return;
        
        // ❗ 關鍵修正：過濾無效的 Ref 元素，確保陣列中都是真實的 DOM 節點
        const validStaffItems = staffItemsRef.current.filter(el => el != null);
        
        console.log("GSAP Initializing. Valid Staff Items Count:", validStaffItems.length);
        
        if (validStaffItems.length !== staffData.length) {
             console.error("Staff list Ref collection failed: Counts do not match.");
        
             gsap.set(cardContentRef.current, { visibility: "visible", opacity: 1 });
             gsap.set(staffItemsRef.current, { opacity: 1 });
             return; 
        }

        const tl = gsap.timeline({ paused: true });

        tl
            // 1. 印章落下震動
            .to(triggerRef.current, { scale: 0.85, y: 6, duration: 0.15, ease: "power2.out" })
            .to(triggerRef.current, { scale: 1, y: 0, duration: 0.3, ease: "elastic.out(1, 0.4)" })

            // 2. 印泥擴散效果
            .to(inkRef.current, { opacity: 1, scale: 1.6, duration: 0.5, ease: "power2.out" }, "-=0.3")

            // 3. Morph 成卡片
            .to(triggerRef.current, {
                width: "720px",
                height: "360px",
                borderRadius: "6px",
                backgroundColor: "#ffffff",
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                duration: 1,
                ease: "expo.inOut"
            }, "-=0.2")

            // 4. 印章消失
            .to(hankoRef.current, { opacity: 0, scale: 2, duration: 0.5, ease: "power2.out" }, "<")

            // 5. 印泥消失
            .to(inkRef.current, { opacity: 0, duration: 0.3 }, "-=0.5")

            // 6. 內容顯示
            .set(cardContentRef.current, { visibility: "visible" })
            .to(cardContentRef.current, { opacity: 1, duration: 0.6 }, "-=0.5")

            // 7. 職員列表逐個滑入 (使用過濾後的陣列)
            .from(validStaffItems, { 
                x: 40,
                opacity: 0,
                duration: 0.55,
                ease: "back.out(1.6)",
                stagger: 0.15
            }, "-=0.4")
            
            // 確保所有 inline 樣式被清除，讓最終 CSS 樣式接管
            .set(validStaffItems, { clearProps: "all" }); 
        
        // 將時間軸實例存入 Ref
        tlInstanceRef.current = tl; 

        const handleClick = () => {
            // 使用函數形式的 setState，保證讀取到最新的 isOpen 狀態
            setIsOpen(prevIsOpen => {
                if (!prevIsOpen) {
                    if (tlInstanceRef.current) {
                        tlInstanceRef.current.play(); // 播放時間軸
                    }
                    return true; // 設置為已開啟
                }
                return prevIsOpen; 
            });
        };

        const trigger = triggerRef.current;
        if (trigger) {
            trigger.addEventListener("click", handleClick);
        }

        // 清理函數：只在元件卸載時運行，銷毀時間軸並移除事件
        return () => {
            if (trigger) {
                trigger.removeEventListener("click", handleClick);
            }
            if (tlInstanceRef.current) {
                tlInstanceRef.current.kill();
            }
        };

    // 關鍵依賴項：僅依賴 staffRefsReady，確保只在 Ref 完整後運行一次。
    }, [staffRefsReady]); 

    const handleAnimate = () => {
            setIsOpen(prevIsOpen => {
                if (!prevIsOpen) {
                    if (tlInstanceRef.current) {
                        tlInstanceRef.current.play();
                    }
                    return true;
                }
                return prevIsOpen; 
            });
        };

    const handleCardContentClick = () => {

     
        console.log("Card content clicked. isOpen:", isOpen);
        if (isOpen) {
            // 確認動畫已經播放完畢 (isOpen 為 true) 才執行跳轉
            navigate('/CRUD_Employee_Contact_Information');
        }
    };

    return (
        <div className="stage">
            {/* 只有在未開啟時顯示提示文字 */}
            {!isOpen && <div className="instruction">CLICK THE SEAL</div>}

            <div className="morph-container" ref={triggerRef} onClick={handleAnimate}>
                <div className="ink-spread" ref={inkRef}></div>

                {/* 印章 SVG */}
                <svg 
                    className="hanko-svg"
                    viewBox="0 0 100 100"
                    ref={hankoRef}
                >
                    <circle cx="50" cy="50" r="48" stroke="none" />
                    <path 
                        fill="#fff"
                        d="M30,30 L70,30 L70,35 L30,35 Z M50,20 L50,80 M30,70 L70,70 L70,65 L30,65 Z"
                        opacity={0.9} 
                    />
                    <path
                        d="M35,40 C35,40 25,50 35,60 M65,40 C65,40 75,50 65,60"
                        stroke="#fff"
                        strokeWidth="2"
                        fill="none"
                        opacity={0.9}
                    />
                </svg>

                {/* 卡片內容 (初始為 visibility: hidden, opacity: 0) */}
                <div className="card-content" ref={cardContentRef}
                onClick={handleCardContentClick}
                >
                    <div className="company-info">
                        <div className="company-name">円縁堂創意</div>
                    </div>

                    <div className="staff-list">
                        {staffData.map((staff, index) => (
                            <div
                                className="staff-item"
                                key={index}
                                // 關鍵：將 ref 指向 useCallback 函數來收集 DOM 元素
                                ref={staffItemRefCallback}
                            >
                                <div className="dot"></div>
                                <span className="staff-role">{staff.role}</span>
                                <span className="staff-name">{staff.name}</span>
                                <span className="contact-details">{staff.email}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Home() {
    return <HankoCard />;
}