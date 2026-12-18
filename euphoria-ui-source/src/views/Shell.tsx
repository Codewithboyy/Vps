
/* ==========================================
   EUPHORIA — ADVANCED SHELL GLASS
   ========================================== */

/* SIDEBAR */
.euphoria - shell #euphoria - navigation {
    background:
    linear - gradient(
        145deg,
        rgba(29, 17, 42, 0.72),
        rgba(9, 7, 16, 0.66)
    ) padding - box,
        linear - gradient(
            145deg,
            rgba(255, 255, 255, 0.23),
            rgba(217, 70, 166, 0.45),
            rgba(139, 92, 246, 0.30),
            rgba(255, 255, 255, 0.08)
        ) border - box!important;

    border: 1px solid transparent!important;

    backdrop - filter: blur(30px) saturate(165 %);
    -webkit - backdrop - filter: blur(30px) saturate(165 %);

    box - shadow:
    0 0 18px rgba(217, 70, 166, 0.12),
        0 0 40px rgba(139, 92, 246, 0.08),
            0 20px 60px rgba(0, 0, 0, 0.36),
                inset 0 1px 0 rgba(255, 255, 255, 0.10);
}

/* TOP NAVBAR */
.euphoria - shell header {
    background: rgba(12, 8, 19, 0.58)!important;

    backdrop - filter: blur(28px) saturate(160 %)!important;
    -webkit - backdrop - filter: blur(28px) saturate(160 %)!important;

    border - bottom: 1px solid rgba(217, 70, 166, 0.22)!important;

    box - shadow:
    0 8px 30px rgba(0, 0, 0, 0.16),
        0 1px 12px rgba(217, 70, 166, 0.06);
}

/* NAVIGATION LINKS */
.euphoria - shell #euphoria - navigation nav a {
    border: 1px solid transparent;
    transition: all 220ms ease;
}

.euphoria - shell #euphoria - navigation nav a:hover {
    background: rgba(217, 70, 166, 0.10)!important;
    border - color: rgba(217, 70, 166, 0.22);

    box - shadow:
    0 0 15px rgba(217, 70, 166, 0.09);
}

/* ACTIVE NAVIGATION */
.euphoria - shell #euphoria - navigation nav a[data - status= "active"] {
    background: rgba(217, 70, 166, 0.15)!important;
    border - color: rgba(217, 70, 166, 0.38);

    box - shadow:
        inset 0 0 14px rgba(217, 70, 166, 0.07),
        0 0 16px rgba(217, 70, 166, 0.10);
}

/* USER PROFILE PANEL */
.euphoria - shell #euphoria - navigation > .euphoria - glass {
    background: rgba(25, 14, 34, 0.55)!important;
    border - color: rgba(217, 70, 166, 0.24)!important;

    backdrop - filter: blur(20px);
    -webkit - backdrop - filter: blur(20px);
}

/* GENERAL GLASS CARDS */
.euphoria - shell.euphoria - glass {
    border - color: rgba(217, 70, 166, 0.28);

    box - shadow:
    0 0 16px rgba(217, 70, 166, 0.07),
        0 12px 35px rgba(0, 0, 0, 0.20),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

/* GLASS HOVER */
.euphoria - shell.euphoria - glass:hover {
    border - color: rgba(225, 145, 255, 0.60);

    box - shadow:
    0 0 12px rgba(217, 70, 166, 0.18),
        0 0 28px rgba(139, 92, 246, 0.13),
            0 15px 40px rgba(0, 0, 0, 0.28),
                inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

/* INNER RESOURCE PANELS */
.euphoria - glass - inset {
    background: rgba(10, 7, 16, 0.32)!important;
    border: 1px solid rgba(255, 255, 255, 0.10)!important;

    backdrop - filter: blur(18px);
    -webkit - backdrop - filter: blur(18px);
}
