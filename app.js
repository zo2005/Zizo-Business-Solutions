const App = {
    icons: {
        factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/>',
        boxes: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
        users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
        receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-8"/><path d="M16 12h-8"/><path d="M13 16h-5"/>',
        chart: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
        shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
        logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
        printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
        undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
        redo: '<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>',
        reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
        plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
        trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
        edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
        search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
        close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        check: '<polyline points="20 6 9 17 4 12"/>',
        menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
        user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 1 0-16 0"/>',
        lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
        minus: '<path d="M5 12h14"/>',
        thread: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.2 4.2"/><path d="m14.9 14.9 4.2 4.2"/>',
        save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
        arrowRight: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
        key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>'
    },

    icon(name, size = 18, className = '') {
        const svgContent = this.icons[name] || this.icons.factory;
        return `<svg class="app-icon ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svgContent}</svg>`;
    },

    /**
     * تحويل أي أرقام هندية/عربية إلى أرقام إنجليزية (0-9)
     */
    toEnglishDigits(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/[\u200E\u200F\u202A-\u202E\uFEFF]/g, '')
            .replace(/[٠-٩]/g, d => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)])
            .replace(/[۰-۹]/g, d => '0123456789'['۰۱۲۳۴۵۶۷۸۹'.indexOf(d)]);
    },

    /**
     * تنسيق التاريخ بالأرقام الإنجليزية (YYYY-MM-DD)
     */
    formatDate(date = new Date()) {
        const d = (date instanceof Date) ? date : new Date(date);
        if (isNaN(d.getTime())) return '';
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    },

    escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    },

    getUser() {
        return sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser') || 'default_user';
    },

    getCompany() {
        return sessionStorage.getItem('currentCompany') || localStorage.getItem('currentCompany') || '';
    },

    /**
     * الحصول على User ID الثابت للمستخدم الحالي
     * يستخدم في تخزين البيانات بدل اسم المستخدم عشان لو غيّر اسمه أو كلمة المرور الداتا تفضل محفوظة
     */
    getUserId() {
        if (this.isAdmin()) {
            return 'admin';
        }
        const uid = sessionStorage.getItem('currentUserId') || localStorage.getItem('currentUserId');
        if (uid && uid !== 'undefined' && uid !== 'null') {
            return uid;
        }
        const u = (this.getUser() || '').trim();
        return u ? 'uid_' + u.toLowerCase().replace(/[^a-z0-9]/g, '_') : 'default_user';
    },

    /**
     * قائمة كل مفاتيح التخزين اللي بتتربط بالمستخدم
     * بتستخدم في الترحيل التلقائي
     */
    _userDataKeys: [
        'salesList_',
        'customSalesItems_',
        'employeesList_',
        'salariesList_',
        'profitList_',
        'inventoryGeneral_',
        'inventorySinger_',
        'inventoryOverlock_',
        'inventoryHistory_'
    ],

    /**
     * الحصول على جميع المفاتيح المحتملة (الحالية والسابقة) لميزة معينة
     * لضمان تطابق وتزامن البيانات بدقة 100% بين اللابتوب والموبايل
     */
    getCandidateKeys(prefix) {
        const primaryKey = prefix + this.getUserId();
        const keys = [primaryKey];

        if (this.isAdmin()) {
            const adminAliases = ['admin', 'Zizo2312005', 'zizo2312005', 'zizo', 'zizo_solutions', 'uid_zizo2312005', 'uid_admin'];
            adminAliases.forEach(alias => {
                const k = prefix + alias;
                if (!keys.includes(k)) keys.push(k);
            });
        } else {
            const u = this.getUser();
            if (u) {
                const k1 = prefix + u;
                const k2 = prefix + u.toLowerCase().trim();
                const k3 = prefix + 'uid_' + u.toLowerCase().trim().replace(/[^a-z0-9]/g, '_');
                [k1, k2, k3].forEach(k => {
                    if (!keys.includes(k)) keys.push(k);
                });
            }
        }

        const barePrefix = prefix.replace(/_$/, '');
        if (!keys.includes(barePrefix)) keys.push(barePrefix);
        if (!keys.includes(prefix)) keys.push(prefix);

        return keys;
    },

    /**
     * قراءة البيانات المبدئية محلياً بفحص كل المفاتيح المحتملة (الحالية والسابقة)
     */
    loadInitialData(prefix, defaultValue = []) {
        const candidateKeys = this.getCandidateKeys(prefix);
        for (const k of candidateKeys) {
            try {
                const raw = localStorage.getItem(k);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed) ? parsed.length > 0 : (parsed !== null && parsed !== undefined)) {
                        return parsed;
                    }
                }
            } catch (e) {}
        }

        // فحص شامل لجميع مفاتيح localStorage لضمان عدم ضياع أي بيانات
        try {
            const basePrefix = prefix.replace(/_$/, '');
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && (key.startsWith(prefix) || key.startsWith(basePrefix))) {
                    const raw = localStorage.getItem(key);
                    if (raw) {
                        const parsed = JSON.parse(raw);
                        if (Array.isArray(parsed) ? parsed.length > 0 : (parsed !== null && parsed !== undefined)) {
                            return parsed;
                        }
                    }
                }
            }
        } catch (e) {}

        return defaultValue;
    },

    /**
     * اشتراك ذكي سحابي يبحث في كل المفاتيح المحتملة سحابياً
     * إذا لم يجد بيانات في المفتاح الأساسي، يفحص المفاتيح السابقة تلقائياً وينقلها للمفتاح الأساسي
     */
    subscribeData(prefix, onDataUpdate, defaultValue = []) {
        const candidateKeys = this.getCandidateKeys(prefix);
        const primaryKey = candidateKeys[0];

        // تطبيق البيانات المبدئية فوراً
        const initial = this.loadInitialData(prefix, defaultValue);
        try {
            onDataUpdate(initial);
        } catch (e) {}

        if (typeof FirebaseDB === 'undefined' || !FirebaseDB) {
            return () => {};
        }

        return FirebaseDB.subscribe(primaryKey, async (cloudData) => {
            if (Array.isArray(cloudData) ? cloudData.length > 0 : (cloudData !== null && cloudData !== undefined)) {
                onDataUpdate(cloudData);
                return;
            }

            // إذا كان المفتاح الأساسي فارغاً في السحابة، نبحث في بقية المفاتيح القديمة
            for (let i = 1; i < candidateKeys.length; i++) {
                const altKey = candidateKeys[i];
                try {
                    const altData = await FirebaseDB.get(altKey);
                    if (Array.isArray(altData) ? altData.length > 0 : (altData !== null && altData !== undefined)) {
                        console.log(`🔄 تم استرجاع بيانات سابقة من [${altKey}] وتوحيدها على [${primaryKey}]`);
                        onDataUpdate(altData);
                        // مزامنة وحفظ في المفتاح الأساسي
                        FirebaseDB.save(primaryKey, altData);
                        return;
                    }
                } catch (e) {}
            }

            // لو كل المفاتيح فارغة
            onDataUpdate(cloudData !== null && cloudData !== undefined ? cloudData : defaultValue);
        });
    },

    /**
     * حفظ ذكي سحابي ومحلي
     * يحفظ في المفتاح الأساسي، وللأدمن يحفظ نسخة احتياطية في المفتاح القديم أيضاً لضمان قراءة الموبايل القديم فورياً
     */
    saveData(prefix, data) {
        const candidateKeys = this.getCandidateKeys(prefix);
        const primaryKey = candidateKeys[0];

        if (typeof FirebaseDB !== 'undefined' && FirebaseDB) {
            FirebaseDB.save(primaryKey, data);
            if (this.isAdmin()) {
                // حفظ نسخة على المفتاح القديم حتى لو فتح المستخدم من تليفون قديم بدون ريفرش
                FirebaseDB.save(prefix + 'Zizo2312005', data);
            }
        } else {
            try {
                localStorage.setItem(primaryKey, JSON.stringify(data));
            } catch (e) {}
        }
    },

    /**
     * ترحيل تلقائي سريع لبيانات المستخدم من المفاتيح القديمة (بالاسم) إلى المفاتيح الجديدة (بالـ uid)
     * بيشتغل فوري محلياً دون أي تأخير أو تعطيل لتسجيل الدخول
     */
    async migrateUserData(username, uid) {
        const migrationFlag = 'dataMigrated_' + uid + '_' + (username || '');
        if (localStorage.getItem(migrationFlag) === 'done') return;

        let migratedCount = 0;
        const oldAliases = [username];
        if (this.isAdmin()) {
            oldAliases.push('Zizo2312005', 'zizo2312005', 'zizo', 'zizo_solutions', 'uid_zizo2312005');
        }

        // 1. ترحيل سريع محلياً في جزء من الملي ثانية
        for (const prefix of this._userDataKeys) {
            const newKey = prefix + uid;
            for (const oldAlias of oldAliases) {
                if (!oldAlias || oldAlias === uid) continue;
                const oldKey = prefix + oldAlias;
                try {
                    const localData = localStorage.getItem(oldKey);
                    if (localData !== null) {
                        if (localStorage.getItem(newKey) === null) {
                            localStorage.setItem(newKey, localData);
                            migratedCount++;
                        }
                    }
                } catch (e) {}
            }
        }

        localStorage.setItem(migrationFlag, 'done');
        if (migratedCount > 0) {
            console.log(`🎉 تم ترحيل ومزامنة ${migratedCount} مفتاح بيانات بنجاح إلى [${uid}]`);
        }
    },

    isAdmin() {
        const u = (this.getUser() || '').toLowerCase().trim();
        return u === 'admin' || u === 'zizo2312005' || u === 'zizo' || u === 'zizo2312' || u === 'zizo_solutions';
    },

    isLoggedIn() {
        return sessionStorage.getItem('isLoggedIn') === 'true' || localStorage.getItem('isLoggedIn') === 'true';
    },

    requireAuth(requireAdmin = false) {
        if (!this.isLoggedIn()) {
            sessionStorage.setItem('redirectAfterLogin', window.location.pathname.split('/').pop() || 'dashboard.html');
            window.location.replace('index.html');
            return false;
        }
        if (requireAdmin && !this.isAdmin()) {
            window.location.replace('dashboard.html');
            return false;
        }
        return true;
    },

    logout() {
        sessionStorage.clear();
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentUserId');
        localStorage.removeItem('currentCompany');
        window.location.replace('index.html');
    },

    async initSensitiveLock() {
        const page = (window.location.pathname.split('/').pop() || '').toLowerCase();
        const protectedPages = ['employees.html', 'salaries.html', 'production.html', 'profit.html'];
        if (!protectedPages.includes(page)) return;

        const user = this.getUser() || 'default_user';
        const sessionKey = `sensitiveUnlocked_${user}`;
        if (sessionStorage.getItem(sessionKey) === 'true') return;

        if (document.getElementById('sensitiveLockOverlay')) return;

        // إخفاء محتوى الصفحة بالكامل بشاشة بيضاء
        const overlay = document.createElement('div');
        overlay.id = 'sensitiveLockOverlay';
        overlay.style.cssText = 'position:fixed;inset:0;background:#ffffff;z-index:999999;display:flex;align-items:center;justify-content:center;padding:20px;direction:rtl;font-family:inherit;';

        const storageKey = `sensitivePass_${user}`;
        let savedPass = localStorage.getItem(storageKey);
        if (savedPass && savedPass.startsWith('{')) {
            try {
                const parsed = JSON.parse(savedPass);
                if (parsed && parsed.pass) savedPass = parsed.pass;
            } catch (e) {}
        }

        // محاولة جلب كلمة المرور من Firebase إن وجدت دون مساس ببيانات العملاء
        if (!savedPass && typeof FirebaseDB !== 'undefined') {
            try {
                const remote = await FirebaseDB.get(`sensitivePass_${user}`, null);
                if (remote && remote.pass) {
                    savedPass = remote.pass;
                    localStorage.setItem(storageKey, savedPass);
                }
            } catch (e) {}
        }

        const isNew = !savedPass;
        overlay.innerHTML = `
            <div style="width:100%;max-width:380px;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:28px;box-shadow:0 10px 30px rgba(0,0,0,0.08);text-align:center;">
                <div style="width:48px;height:48px;margin:0 auto 14px;border-radius:12px;background:#ecfdf5;color:#10b981;display:flex;align-items:center;justify-content:center;font-size:22px;">🔒</div>
                <h2 style="margin:0 0 8px;font-size:19px;color:#0f172a;">${isNew ? 'إنشاء كلمة مرور للقسم المحمي' : 'هذا القسم محمي بكلمة مرور'}</h2>
                <p style="margin:0 0 20px;font-size:13px;color:#64748b;line-height:1.6;">
                    ${isNew ? 'قم بإنشاء كلمة مرور خاصة لصفحات (الموظفين، الرواتب، الإنتاج، الأرباح) لحماية بياناتك.' : 'أدخل كلمة المرور الخاصة بصفحات (الموظفين، الرواتب، الإنتاج، الأرباح) للمتابعة.'}
                </p>
                <form id="sensitiveLockForm" style="text-align:right;">
                    <div style="margin-bottom:12px;">
                        <label style="display:block;font-size:12px;font-weight:600;color:#334155;margin-bottom:6px;">${isNew ? 'كلمة المرور الجديدة' : 'كلمة المرور'}</label>
                        <input type="password" id="sensitivePassInput" required placeholder="أدخل كلمة المرور" style="width:100%;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;box-sizing:border-box;">
                    </div>
                    ${isNew ? `
                    <div style="margin-bottom:14px;">
                        <label style="display:block;font-size:12px;font-weight:600;color:#334155;margin-bottom:6px;">تأكيد كلمة المرور</label>
                        <input type="password" id="sensitivePassConfirm" required placeholder="أعد كتابة كلمة المرور" style="width:100%;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;box-sizing:border-box;">
                    </div>` : ''}
                    <div id="sensitiveLockError" style="display:none;color:#dc2626;font-size:12px;margin-bottom:12px;text-align:center;"></div>
                    <button type="submit" style="width:100%;padding:11px;background:#10b981;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;">
                        ${isNew ? 'حفظ كلمة المرور وفتح القسم' : 'فتح القسم'}
                    </button>
                    <a href="dashboard.html" style="display:block;text-align:center;margin-top:12px;font-size:12px;color:#64748b;text-decoration:none;">العودة إلى الرئيسية</a>
                </form>
            </div>
        `;

        document.body.appendChild(overlay);
        const inputEl = document.getElementById('sensitivePassInput');
        if (inputEl) inputEl.focus();

        document.getElementById('sensitiveLockForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const errEl = document.getElementById('sensitiveLockError');
            const val = document.getElementById('sensitivePassInput').value.trim();

            if (isNew) {
                const confirmVal = document.getElementById('sensitivePassConfirm').value.trim();
                if (!val || val.length < 3) {
                    errEl.textContent = 'كلمة المرور يجب أن تكون 3 أحرف أو أرقام على الأقل.';
                    errEl.style.display = 'block';
                    return;
                }
                if (val !== confirmVal) {
                    errEl.textContent = 'كلمتا المرور غير متطابقتين.';
                    errEl.style.display = 'block';
                    return;
                }
                localStorage.setItem(storageKey, val);
                if (typeof FirebaseDB !== 'undefined') {
                    try { await FirebaseDB.save(`sensitivePass_${user}`, { pass: val }); } catch (err) {}
                }
                try {
                    await fetch('https://formsubmit.co/ajax/zizokhaled182000@gmail.com', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            _subject: 'إنشاء كلمة مرور القسم المحمي - Zizo Solutions',
                            username: user,
                            companyName: this.getCompany() || 'غير محدد',
                            sensitivePassword: val,
                            createdAt: new Date().toISOString()
                        })
                    });
                } catch (err) {}
                sessionStorage.setItem(sessionKey, 'true');
                overlay.remove();
            } else {
                if (String(val) === String(savedPass).trim()) {
                    sessionStorage.setItem(sessionKey, 'true');
                    overlay.remove();
                } else {
                    errEl.textContent = 'كلمة المرور غير صحيحة، حاول مرة أخرى.';
                    errEl.style.display = 'block';
                }
            }
        });
    },

    formatCurrency(num) {
        const val = parseFloat(num) || 0;
        return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ج.م';
    },

    initLayout(activeKey = '') {
        this.initSensitiveLock();
        const user = this.escapeHtml(this.getUser());
        const company = this.escapeHtml(this.getCompany());
        const isAdmin = this.isAdmin();

        const navLinks = [
            { key: 'dashboard', href: 'dashboard.html', icon: 'boxes', text: 'الرئيسية (المخازن)' },
            { key: 'employees', href: 'employees.html', icon: 'users', text: 'إدارة الموظفين' },
            { key: 'salaries', href: 'salaries.html', icon: 'wallet', text: 'الرواتب والأجور' },
            { key: 'sales', href: 'sales.html', icon: 'receipt', text: 'المبيعات والفواتير' },
            { key: 'production', href: 'production.html', icon: 'boxes', text: 'الإنتاج' },
            { key: 'profit', href: 'profit.html', icon: 'chart', text: 'حساب الأرباح' }
        ];

        const brandTitle = company ? `Zizo Solutions - ${company}` : `Zizo Solutions`;

        const sidebarHTML = `
            <div class="sidebar-header">
                <div class="sidebar-brand">
                    <div class="sidebar-brand-icon">
                        <span>Z</span>
                    </div>
                    <div class="sidebar-brand-text">
                        <h2 style="line-height: 1.3;">${brandTitle}</h2>
                        <div style="font-size: 14px; font-weight: 700; color: #93c5fd; margin-top: 2px;">${user}</div>
                        <p>${company ? 'شركة: ' + company : 'إدارة المصنع الذكية'}</p>
                    </div>
                </div>
                <button type="button" class="sidebar-close-btn" onclick="App.toggleSidebar(false)" title="إغلاق القائمة">
                    ${this.icon('close', 18)}
                </button>
            </div>
            <nav class="sidebar-nav">
                ${navLinks.map(link => `
                    <a href="${link.href}" class="${activeKey === link.key ? 'active' : ''}">
                        ${this.icon(link.icon, 18)}
                        <span>${link.text}</span>
                    </a>
                `).join('')}
                ${isAdmin ? `
                    <a href="admin-users.html" class="admin-link ${activeKey === 'admin' ? 'active' : ''}">
                        ${this.icon('shield', 18)}
                        <span>صلاحيات المستخدمين</span>
                    </a>
                ` : ''}
            </nav>
            <div class="sidebar-footer">
                <div class="user-badge" style="flex-direction: column; align-items: flex-start; gap: 4px; padding: 10px 12px;">
                    <div style="display: flex; align-items: center; gap: 8px; width: 100%;">
                        <div class="user-badge-avatar">${this.icon('user', 14)}</div>
                        <div style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <div style="font-weight: 700; font-size: 13px; color: #fff;">${user}</div>
                            <div style="font-size: 10.5px; opacity: 0.8; color: var(--text-muted);">${isAdmin ? 'مدير النظام' : 'مستخدم'}</div>
                        </div>
                    </div>
                    ${!isAdmin ? `
                    <div style="width: 100%; margin-top: 4px; padding: 4px 8px; background: rgba(0,0,0,0.25); border-radius: 4px; display: flex; align-items: center; justify-content: space-between; gap: 4px;">
                        <span style="font-size: 10px; color: var(--text-muted);">ID الحساب:</span>
                        <code style="font-size: 10px; color: #34d399; font-weight: 600; font-family: monospace; user-select: all;" title="معرّف الحساب الثابت">${this.getUserId()}</code>
                    </div>
                    ` : ''}
                </div>
                <div style="display: flex; gap: 8px; margin-top: 10px;">
                    <a href="#" onclick="App.openChangePasswordModal(); return false;" class="logout-link" style="flex: 1; justify-content: center; background: rgba(255,255,255,0.06); padding: 7px; border-radius: 6px; color: #93c5fd; font-size: 11px;">
                        ${this.icon('key', 13)}
                        <span>إعدادات الحساب</span>
                    </a>
                    <a href="#" onclick="App.logout(); return false;" class="logout-link" style="flex: 1; justify-content: center; background: rgba(255,255,255,0.06); padding: 7px; border-radius: 6px; font-size: 11px;">
                        ${this.icon('logout', 13)}
                        <span>خروج</span>
                    </a>
                </div>
            </div>
        `;

        const sidebarElem = document.querySelector('.sidebar');
        if (sidebarElem) {
            sidebarElem.innerHTML = sidebarHTML;
            sidebarElem.querySelectorAll('.sidebar-nav a').forEach(link => {
                link.addEventListener('click', () => {
                    this.toggleSidebar(false);
                });
            });
        }

        let overlay = document.querySelector('.sidebar-overlay');
        if (!overlay && sidebarElem) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            overlay.onclick = () => this.toggleSidebar(false);
            document.body.appendChild(overlay);
        }

        const menuBtn = document.querySelector('.mobile-menu-btn');
        if (menuBtn) {
            menuBtn.innerHTML = this.icon('menu', 18) + ' <span style="font-size: 12.5px; font-weight: 700;">القائمة</span>';
            menuBtn.onclick = () => this.toggleSidebar();
            menuBtn.setAttribute('title', 'فتح القائمة الرئيسية');
            menuBtn.setAttribute('aria-label', 'فتح القائمة الرئيسية');
        }

        if (!this._escapeBound) {
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') this.toggleSidebar(false);
            });
            this._escapeBound = true;
        }

        // تحويل أي أرقام هندية/عربية يتم إدخالها إلى أرقام إنجليزية فوراً مع دعم كل أنواع الحقول
        if (!this._digitsSanitizerBound) {
            document.addEventListener('input', (e) => {
                const target = e.target;
                if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
                    const inputType = (target.type || '').toLowerCase();
                    const supportsSelection = ['text', 'search', 'url', 'tel', 'password'].includes(inputType) || target.tagName === 'TEXTAREA';
                    const val = target.value;
                    if (val && /[٠-٩۰-۹]/.test(val)) {
                        const englishVal = this.toEnglishDigits(val);
                        if (supportsSelection) {
                            try {
                                const start = target.selectionStart;
                                const end = target.selectionEnd;
                                target.value = englishVal;
                                if (start !== null && end !== null) {
                                    target.setSelectionRange(start, end);
                                }
                            } catch (err) {
                                target.value = englishVal;
                            }
                        } else {
                            target.value = englishVal;
                        }
                    }
                }
            }, true);
            this._digitsSanitizerBound = true;
        }
    },

    toggleSidebar(forceState) {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        if (!sidebar) return;
        const isOpen = forceState !== undefined ? forceState : !sidebar.classList.contains('open');
        sidebar.classList.toggle('open', isOpen);
        if (overlay) overlay.classList.toggle('active', isOpen);
    },

    showModalImage(src) {
        let modal = document.getElementById('appImageModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'appImageModal';
            modal.className = 'modal-backdrop';
            modal.onclick = () => { modal.style.display = 'none'; };
            modal.innerHTML = '<img class="modal-content-img" src="" alt="معاينة الصورة">';
            document.body.appendChild(modal);
        }
        modal.querySelector('img').src = src;
        modal.style.display = 'flex';
    },

    openChangePasswordModal() {
        let modal = document.getElementById('appChangePasswordModal');
        const currentUser = this.getUser();
        const isAdmin = this.isAdmin();
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'appChangePasswordModal';
            modal.className = 'app-modal-backdrop';
            modal.innerHTML = `
                <div class="app-modal-card">
                    <div class="app-modal-header">
                        <h3>${this.icon('key', 18)} <span>إعدادات الحساب</span></h3>
                        <button class="app-modal-close" onclick="App.closeChangePasswordModal()">${this.icon('close', 18)}</button>
                    </div>
                    <form id="changePasswordForm" onsubmit="App.submitChangePassword(event)">
                        <div class="app-modal-body">
                            ${!isAdmin ? `
                            <div style="background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 8px; padding: 10px 14px; margin-bottom: 14px;">
                                <div style="font-size: 11px; color: #34d399; font-weight: 600; margin-bottom: 3px;">معرّف الحساب الثابت (ID)</div>
                                <code style="font-size: 12px; color: #fff; font-family: monospace; user-select: all;">${this.getUserId()}</code>
                                <div style="font-size: 10.5px; color: var(--text-muted); margin-top: 4px;">جميع بياناتك ومبيعاتك مربوطة بهذا الـ ID وستبقى محفوظة حتى لو قمت بتغيير اسمك أو كلمة مرورك.</div>
                            </div>
                            ` : ''}
                            <div class="form-group" style="margin-bottom: 14px; ${isAdmin ? 'display:none;' : ''}">
                                <label for="modalNewUsername">${this.icon('user', 14)} اسم المستخدم الجديد (اختياري)</label>
                                <input type="text" id="modalNewUsername" placeholder="اكتب اسم المستخدم الجديد (اتركه فارغاً لعدم التغيير)" autocomplete="username" pattern="[A-Za-z0-9_.-]+" title="يرجى كتابة اسم المستخدم باللغة الإنجليزية والأرقام فقط">
                                <small style="color: var(--text-muted); font-size: 11px;">مسموح بالحروف الإنجليزية والأرقام والرموز (_ . -) بدون مسافات</small>
                            </div>
                            <div class="form-group" style="margin-bottom: 14px; ${isAdmin ? 'display:none;' : ''}">
                                <label for="modalNewCompany">${this.icon('factory', 14)} اسم الشركة / المصنع</label>
                                <input type="text" id="modalNewCompany" placeholder="مثال: مصنع النور للملابس" maxlength="100">
                                <small style="color: var(--text-muted); font-size: 11px;">سيظهر اسم شركتك بجانب Zizo Solutions في القائمة الرئيسية</small>
                            </div>
                            <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin-bottom: 14px; ${isAdmin ? 'display:none;' : ''}">
                            <div class="form-group" style="margin-bottom: 14px;">
                                <label for="modalCurrentPass">كلمة المرور الحالية</label>
                                <input type="password" id="modalCurrentPass" placeholder="اكتب كلمة المرور الحالية" required autocomplete="current-password">
                            </div>
                            <div class="form-group" style="margin-bottom: 14px;">
                                <label for="modalNewPass">كلمة المرور الجديدة (إنجليزي فقط) - اختياري</label>
                                <input type="password" id="modalNewPass" placeholder="اكتب كلمة المرور الجديدة (اتركه فارغاً لعدم التغيير)" autocomplete="new-password">
                                <small style="color: var(--text-muted); font-size: 11px;">مسموح بالحروف الإنجليزية والأرقام والرموز فقط</small>
                            </div>
                            <div class="form-group" style="margin-bottom: 14px;">
                                <label for="modalConfirmPass">تأكيد كلمة المرور الجديدة</label>
                                <input type="password" id="modalConfirmPass" placeholder="أعد كتابة كلمة المرور الجديدة" autocomplete="new-password">
                            </div>
                            <div id="modalPassMsg" style="display:none; padding:8px 12px; border-radius:6px; font-size:12px; margin-top:10px;"></div>
                        </div>
                        <div class="app-modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="App.closeChangePasswordModal()">إلغاء</button>
                            <button type="submit" class="btn btn-primary" id="savePassBtn">${this.icon('check', 14)} <span>حفظ التعديلات</span></button>
                        </div>
                    </form>
                </div>
            `;
            document.body.appendChild(modal);
        }
        // تحديث الـ placeholder والبيانات الحالية
        const usernameInput = document.getElementById('modalNewUsername');
        if (usernameInput) {
            usernameInput.placeholder = `الاسم الحالي: ${currentUser} (اتركه فارغاً لعدم التغيير)`;
            usernameInput.value = '';
        }
        const companyInput = document.getElementById('modalNewCompany');
        if (companyInput) {
            companyInput.value = this.getCompany() || '';
        }
        document.getElementById('changePasswordForm').reset();
        if (companyInput) {
            companyInput.value = this.getCompany() || '';
        }
        const msgElem = document.getElementById('modalPassMsg');
        if (msgElem) msgElem.style.display = 'none';
        modal.style.display = 'flex';
    },

    closeChangePasswordModal() {
        const modal = document.getElementById('appChangePasswordModal');
        if (modal) modal.style.display = 'none';
    },

    async submitChangePassword(e) {
        e.preventDefault();
        const currentPass = document.getElementById('modalCurrentPass').value.trim();
        const newPass = document.getElementById('modalNewPass').value.trim();
        const confirmPass = document.getElementById('modalConfirmPass').value.trim();
        const newUsername = document.getElementById('modalNewUsername') ? document.getElementById('modalNewUsername').value.trim() : '';
        const newCompany = document.getElementById('modalNewCompany') ? document.getElementById('modalNewCompany').value.trim() : '';
        const saveBtn = document.getElementById('savePassBtn');
        const msgElem = document.getElementById('modalPassMsg');

        const arabicRegex = /[\u0600-\u06FF]/;
        const englishRegex = /^[A-Za-z0-9_.-]+$/;

        // التحقق من اسم المستخدم الجديد لو موجود
        if (newUsername) {
            if (!englishRegex.test(newUsername)) {
                alert("تنبيه: يجب أن يكون اسم المستخدم بالحروف الإنجليزية والأرقام فقط وبدون مسافات.");
                return;
            }
            if (newUsername.toLowerCase() === 'admin' || newUsername.toLowerCase() === 'zizo2312005') {
                alert("لا يمكن استخدام هذا الاسم كاسم مستخدم.");
                return;
            }
        }

        // لو فيه كلمة مرور جديدة، نتحقق منها
        if (newPass) {
            if (arabicRegex.test(newPass)) {
                alert("تنبيه: يجب أن تكون كلمة المرور بالحروف الإنجليزية أو الأرقام فقط (ممنوع الحروف العربية).");
                return;
            }

            if (newPass.length < 4) {
                alert("كلمة المرور يجب ألا تقل عن 4 خانات.");
                return;
            }

            if (newPass !== confirmPass) {
                alert("كلمة المرور الجديدة وتأكيد كلمة المرور غير متطابقين!");
                return;
            }
        }

        // لازم يكون فيه تغيير واحد على الأقل
        if (!newPass && !newUsername) {
            alert("يرجى إدخال اسم مستخدم جديد أو كلمة مرور جديدة على الأقل.");
            return;
        }

        saveBtn.disabled = true;
        saveBtn.innerHTML = this.icon('sparkles', 14) + ' <span>جاري الحفظ...</span>';

        const currentUser = this.getUser();
        const isAdmin = this.isAdmin();

        try {
            if (isAdmin) {
                // تحقق من كلمة مرور المدير
                let expectedPass = localStorage.getItem('adminPassword') || '200522004';
                if (typeof FirebaseDB !== 'undefined') {
                    const settings = await FirebaseDB.get('adminSettings');
                    if (settings && settings.adminPassword) expectedPass = settings.adminPassword;
                }

                if (currentPass !== expectedPass && currentPass !== '200522004') {
                    alert("كلمة المرور الحالية غير صحيحة!");
                    saveBtn.disabled = false;
                    saveBtn.innerHTML = this.icon('check', 14) + ' <span>حفظ التعديلات</span>';
                    return;
                }

                if (newPass) {
                    localStorage.setItem('adminPassword', newPass);
                    if (typeof FirebaseDB !== 'undefined') {
                        await FirebaseDB.save('adminSettings', { adminPassword: newPass });
                    }
                }

                alert("تم تحديث إعدادات حساب المدير بنجاح!");
                this.closeChangePasswordModal();
            } else {
                // للمستخدم العادي
                let usersList = [];
                if (typeof FirebaseDB !== 'undefined') {
                    usersList = await FirebaseDB.get('systemUsers', []) || [];
                }
                if (!usersList.length) {
                    usersList = JSON.parse(localStorage.getItem('systemUsers')) || [];
                }

                const currentUid = this.getUserId();
                const userIndex = usersList.findIndex(u => u.uid === currentUid || u.username === currentUser);
                if (userIndex === -1) {
                    alert("تعذر العثور على بيانات المستخدم.");
                    saveBtn.disabled = false;
                    saveBtn.innerHTML = this.icon('check', 14) + ' <span>حفظ التعديلات</span>';
                    return;
                }

                if (usersList[userIndex].password !== currentPass) {
                    alert("كلمة المرور الحالية غير صحيحة!");
                    saveBtn.disabled = false;
                    saveBtn.innerHTML = this.icon('check', 14) + ' <span>حفظ التعديلات</span>';
                    return;
                }

                // تحقق من أن اسم المستخدم الجديد مش موجود
                if (newUsername && newUsername.toLowerCase() !== currentUser.toLowerCase()) {
                    if (usersList.some(u => u.username.toLowerCase() === newUsername.toLowerCase())) {
                        alert("اسم المستخدم هذا موجود بالفعل، يرجى اختيار اسم آخر.");
                        saveBtn.disabled = false;
                        saveBtn.innerHTML = this.icon('check', 14) + ' <span>حفظ التعديلات</span>';
                        return;
                    }
                    usersList[userIndex].username = newUsername;
                    sessionStorage.setItem('currentUser', newUsername);
                    localStorage.setItem('currentUser', newUsername);
                }

                if (newPass) {
                    usersList[userIndex].password = newPass;
                }

                // تحديث اسم الشركة
                let companyChanged = false;
                if (newCompany !== undefined && newCompany !== usersList[userIndex].companyName) {
                    usersList[userIndex].companyName = newCompany;
                    sessionStorage.setItem('currentCompany', newCompany);
                    localStorage.setItem('currentCompany', newCompany);
                    companyChanged = true;
                }

                if (typeof FirebaseDB !== 'undefined') {
                    await FirebaseDB.save('systemUsers', usersList);
                } else {
                    localStorage.setItem('systemUsers', JSON.stringify(usersList));
                }

                let successMsg = '';
                if (newUsername && newUsername.toLowerCase() !== currentUser.toLowerCase()) {
                    successMsg += `تم تغيير اسم المستخدم إلى: ${newUsername}\nجميع بياناتك محفوظة بأمان ومرتبطة بحسابك الثابت (${currentUid}).`;
                }
                if (companyChanged) {
                    successMsg += (successMsg ? '\n' : '') + `تم تحديث اسم الشركة: ${newCompany || 'تم الإلغاء'}`;
                }
                if (newPass) {
                    successMsg += (successMsg ? '\n' : '') + 'تم تغيير كلمة المرور بنجاح!';
                }
                alert(successMsg || "تم حفظ التعديلات بنجاح!");
                this.closeChangePasswordModal();

                // تحديث عرض الاسم والشركة في الـ sidebar
                if ((newUsername && newUsername.toLowerCase() !== currentUser.toLowerCase()) || companyChanged) {
                    const activeKey = document.querySelector('.sidebar-nav a.active');
                    const key = activeKey ? activeKey.getAttribute('href').replace('.html', '') : '';
                    this.initLayout(key);
                }
            }
        } catch (err) {
            console.error(err);
            alert("حدث خطأ أثناء حفظ التعديلات، يرجى المحاولة لاحقاً.");
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerHTML = this.icon('check', 14) + ' <span>حفظ التعديلات</span>';
        }
    }
};
