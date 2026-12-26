(() => {
    const steps = [
        'X세대 공부법은 틀렸다', '마우스댄스', '연음 강세 집중 훈련',
        '결론부터말하기', '부사 콜로케이션', '현지인 라이프'
    ];
    const page = new URL(location.href);
    const course = page.searchParams.get('course') === 'beginner';
    const byId = id => document.getElementById(id);
    const openButton = byId('beginner-open');
    const importInput = byId('beginner-import');
    const adminStatus = byId('beginner-admin-status');
    const store = () => firebase.firestore();
    const allowedInApp = () => !testMode && !requestedTestMode;
    const stepLabel = key => window.StackUpBeginnerCourses.keyLabel(key);

    function navigate(enabled, review = false) {
        const destination = new URL(location.href);
        if (enabled) destination.searchParams.set('course', 'beginner');
        else destination.searchParams.delete('course');
        destination.hash = review ? 'beginner-review' : '';
        (enabled ? location.assign : location.replace).call(location, destination);
    }

    const grantKey = 'stackup.header.grant.v1';
    function rememberGrant(uid, granted) {
        try {
            if (uid) localStorage.setItem(grantKey, JSON.stringify({uid,granted}));
            else localStorage.removeItem(grantKey);
        } catch {}
    }
    let permissionWatch;
    function syncHeader(user) {
        permissionWatch?.();
        clearAdmin();
        if (!user) rememberGrant(null);
        if (!user) { setAllowed(false); return; }
        let cached;
        try { cached = JSON.parse(localStorage.getItem(grantKey)); } catch {}
        const known = cached?.uid === user.uid;
        setAllowed(known && cached.granted);
        if (!known) {
            openButton.hidden = false;
            openButton.style.visibility = 'hidden';
            openButton.disabled = true;
        }
        permissionWatch = watchAccess(user.uid, setAllowed);
    }
    function setAllowed(value) {
        openButton.style.visibility = '';
        openButton.disabled = !value;
        openButton.hidden = !value;
    }

    function element(tag, label, className) {
        const node = document.createElement(tag);
        if (label) node.textContent = label;
        if (className) node.className = className;
        return node;
    }

    function button(label, action, className) {
        const node = element('button', label, className);
        node.type = 'button';
        node.addEventListener('click', action);
        return node;
    }

    function hasAudioRange(card) {
        return Number.isFinite(card.start) && Number.isFinite(card.end) && card.start >= 0 && card.end > card.start;
    }

    function validContent(data) {
        const key = /^[a-z0-9-]{1,70}$/;
        if (!data || !Number.isInteger(data.step) || data.step < 1 || data.step > steps.length ||
            !Array.isArray(data.chapters) || !data.chapters.length) return false;
        if (data.audio != null && (typeof data.audio !== 'string' ||
            !/^audio\/beginner\/[a-z0-9-]+\.mp3$/.test(data.audio))) return false;
        const chapterIds = new Set();
        const cardIds = new Set();
        return data.chapters.every(chapter => {
            if (!chapter || typeof chapter.id !== 'string' || !key.test(chapter.id) ||
                chapterIds.has(chapter.id) || typeof chapter.title !== 'string' || !chapter.title.trim() ||
                (chapter.audio != null && (typeof chapter.audio !== 'string' ||
                    !/^audio\/E-Step1\/1-\d{2}\.mp3$/.test(chapter.audio))) ||
                !Array.isArray(chapter.cards) || !chapter.cards.length) return false;
            chapterIds.add(chapter.id);
            return chapter.cards.every(card => {
                if (!card || typeof card.id !== 'string' || !key.test(card.id) ||
                    typeof card.ko !== 'string' || !card.ko.trim() ||
                    typeof card.en !== 'string' || !card.en.trim() || cardIds.has(card.id)) return false;
                if (card.ipa != null && typeof card.ipa !== 'string') return false;
                if ((card.start != null || card.end != null) && !hasAudioRange(card)) return false;
                cardIds.add(card.id);
                return true;
            });
        });
    }

    function isOriginalChapter(chapter) {
        return chapter.id === 'ch01' && chapter.cards.length === 26 && chapter.cards.every(card =>
            /^s1-ch01-(present|past)-(0[1-9]|1[0-3])$/.test(card.id) && !hasAudioRange(card));
    }

    function mergeChapters(content, defaults, outline) {
        const chapters = new Map(outline.map(chapter => [chapter.id, {
            ...chapter, cards: [], audio: ''
        }]));
        for (const source of [defaults, content]) {
            for (const chapter of source?.chapters || []) {
                if (source === content && content.step === 1 && isOriginalChapter(chapter)) continue;
                const template = chapters.get(chapter.id);
                // Keep the restored print order when an older Firestore copy is loaded.
                // Newer published revisions and unrelated chapters use the regular import path.
                if (source === content && content.step === 1 && template?.printRevision &&
                    (chapter.printRevision || 0) < template.printRevision) {
                    const remote = new Map(chapter.cards.map(card => [card.id, card]));
                    const ids = new Set(template.cards.map(card => card.id));
                    const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '');
                    const texts = new Set(template.cards.map(card => normalize(card.en)));
                    const sameTrack = chapter.audio && chapter.audio === template.audio;
                    const restored = template.cards.map(card => {
                        const old = remote.get(card.id);
                        if (sameTrack && !hasAudioRange(card) && old && hasAudioRange(old) &&
                            normalize(old.en) === normalize(card.en)) {
                            return {...card, start: old.start, end: old.end};
                        }
                        return card;
                    });
                    for (const card of chapter.cards) {
                        if (ids.has(card.id) || texts.has(normalize(card.en))) continue;
                        const extra = {...card};
                        if (!sameTrack) { delete extra.start; delete extra.end; }
                        restored.push(extra);
                    }
                    chapters.set(chapter.id, {...template, cards: restored});
                    continue;
                }
                const number = /^ch(\d+)$/.exec(chapter.id)?.[1];
                let audio = chapter.textOnly ? '' : (chapter.audio || source.audio || '');
                let cards = chapter.cards;
                // A legacy server import may have the same cards with positions in the previous combined audio.
                if (source === content && content.step === 1 && !chapter.audio &&
                    template?.audio?.startsWith('audio/E-Step1/')) {
                    const packagedCards = new Map(template.cards.map(card => [card.id, card]));
                    if (cards.every(card => packagedCards.get(card.id)?.en === card.en)) {
                        audio = template.audio;
                        cards = cards.map(card => {
                            const {start, end} = packagedCards.get(card.id);
                            return {...card, start, end};
                        });
                    }
                }
                chapters.set(chapter.id, {...chapter, cards, audio, title: template?.title || chapter.title,
                    label: template?.label || (number ? 'Chapter ' + number : chapter.id)});
            }
        }
        return [...chapters.values()].sort((a, b) => a.id.localeCompare(b.id));
    }

    async function loadCatalog(owner) {
        const access = store().collection('beginnerAccess').doc(owner);
        const grant = await access.get({source: 'server'});
        if (firebase.auth().currentUser?.uid !== owner) return null;
        rememberGrant(owner,grant.exists);
        if (!grant.exists) return null;
        const courses = window.StackUpBeginnerCourses;
        const {steps: packagedSteps, gabriel, outlines} = courses.bundledContent();
        const bundledSteps = new Map(packagedSteps.map(content => [content.step, content]));
        if (packagedSteps.some(content => !validContent(content))) throw new Error('잉글리스트 자료가 올바르지 않아요.');
        const snapshot = await store().collection('beginnerContent').get({source: 'server'});
        const stepsOnServer = new Map(snapshot.docs.flatMap(doc => {
            const content = doc.data();
            return validContent(content) && doc.id === 'step' + content.step ? [[content.step, content]] : [];
        }));
        const catalog = {};
        const english = steps.map((title, idx) => {
            const number = idx + 1;
            const chapters = mergeChapters(stepsOnServer.get(number), bundledSteps.get(number), outlines[number] || []);
            const seen = new Set();
            for (const chapter of chapters) {
                if (!chapter.cards.length) continue;
                const sentences = chapter.cards.flatMap(card => {
                    if (seen.has(card.id)) return [];
                    seen.add(card.id);
                    return [{
                        courseId: 's' + number + '_' + card.id,
                        text: card.en, trans: card.ko,
                        ...(card.ipa && {ipa: card.ipa}),
                        ...(chapter.audio && hasAudioRange(card) && {start: card.start, end: card.end}),
                        ...(card.speaker && {speaker: card.speaker}),
                        ...(card.leadIn && {leadIn: card.leadIn}),
                        ...(card.group && {group: card.group}),
                        ...(card.exampleAnswer && {context: '빈칸 연습 예시 답안'})
                    }];
                });
                if (sentences.length) catalog[courses.englishKey(number, chapter.id)] = {
                    mystory: {title: chapter.title, audio: chapter.audio, sentences}
                };
            }
            return {number, title, chapters};
        });
        courses.setCourses(gabriel, english);
        for (const chapter of gabriel) {
            for (const day of chapter.days) {
                if (day.lesson) catalog[courses.key(day)] = {mystory: day.lesson};
            }
        }
        return catalog;
    }

    function legacyProgressPatch(data, catalog) {
        const imported = {...data.stackUpCourseImported};
        const cardStats = {};
        const memory = {};
        const rounds = {};
        const jubs = Array.isArray(data.jubs) ? [...data.jubs] : [];
        let changed = false;
        const byStep = new Map();
        for (const [chapter, {mystory: part}] of Object.entries(catalog)) {
            const step = /^e(\d+)-/.exec(chapter)?.[1];
            if (!step) continue;
            if (!byStep.has(step)) byStep.set(step, []);
            byStep.get(step).push(...part.sentences.map(card => ({card, chapter, audio: part.audio})));
        }
        for (const [step, items] of byStep) {
            if (imported[step]) continue;
            const prefix = 's' + Number(step);
            const keys = Object.keys(data.ratings || {}).concat(Object.keys(data.saved || {}))
                .filter(key => key.startsWith(prefix + '_'));
            const available = new Set(items.map(({card}) => card.courseId));
            const replacedLegacyCard = key => step === '01' && /^s1_s1-ch01-(present|past)-(0[1-9]|1[0-3])$/.test(key);
            if (keys.some(key => !available.has(key) && !replacedLegacyCard(key))) continue;
            const roundKey = step + '_mystory';
            const oldRounds = ['study', 'quiz'].reduce((count, kind) => {
                const value = data.rounds?.[prefix + '_' + kind];
                return count + (Number.isSafeInteger(value) && value > 0 ? value : 0);
            }, 0);
            if (oldRounds && data.stackUpHome?.rounds?.[roundKey] == null) rounds[roundKey] = oldRounds;
            for (const {card, chapter, audio} of items) {
                const key = card.courseId;
                const previous = data.ratings?.[key];
                if (['술술', '버벅', '막힘'].includes(previous?.grade) && !data.cardStats?.[key]) {
                    cardStats[key] = previous.grade;
                    if (Number.isFinite(previous.memory?.due) && Number.isFinite(previous.memory?.last_review)) {
                        memory[key] = previous.memory;
                    }
                }
                if (data.saved?.[key] === true && !jubs.some(jub => jub.id === key || (jub.ch === step && jub.eng === card.text))) {
                    jubs.push({id: key, ch: chapter, baseType: 'mystory', section: '본문',
                        eng: card.text, kor: card.trans, ipa: card.ipa || '', originalEng: card.text,
                        audio, start: card.start || 0, end: card.end || 0});
                }
            }
            imported[step] = true;
            changed = true;
        }
        if (!changed) return null;
        const home = {
            ...(Object.keys(rounds).length && {rounds}),
            ...(Object.keys(memory).length && {memory})
        };
        return {
            stackUpCourseImported: imported,
            ...(Object.keys(cardStats).length && {cardStats}),
            ...(jubs.length !== (data.jubs?.length || 0) && {jubs}),
            ...(Object.keys(home).length && {stackUpHome: home})
        };
    }

    function watchAccess(owner, callback) {
        return store().collection('beginnerAccess').doc(owner)
            .onSnapshot({includeMetadataChanges: true}, snapshot => {
                if (firebase.auth().currentUser?.uid === owner &&
                    !snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites) {
                    rememberGrant(owner,snapshot.exists);
                    callback(snapshot.exists);
                }
            }, () => { if (firebase.auth().currentUser?.uid === owner) callback(false); });
    }

    window.StackUpBeginner = {
        course, loadCatalog, legacyProgressPatch, watchAccess, stepLabel, syncHeader,
        openReviewOnLoad: course && page.hash === '#beginner-review',
        exit: () => navigate(false)
    };

    openButton.addEventListener('click', () => navigate(true));
    byId('stackup-home-shortcut').addEventListener('click', () => navigate(false));

    if (course) {
        document.documentElement.classList.add('beginner-course');
        document.body.classList.add('beginner-course');
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#fffef5');
        byId('stackup-home-shortcut').hidden = false;
        byId('beginner-quiz-course-fields').hidden = false;
        byId('beginner-quiz-range-fields').hidden = false;
        const brand = document.querySelector('.nav-brand');
        brand.setAttribute('aria-label', '왕초보 홈');
        brand.querySelector('img').src = 'beginner.png';
        brand.querySelector('span').textContent = '왕초보';
        byId('fsrs-title').textContent = 'FSRS 누적 복습 현황';
        byId('f-mystory').textContent = '본문';
    }

    let adminOwner;
    let adminGrants = null;
    let adminWatch;
    let importPending = false;
    const accessPending = new Set();

    function currentAdmin() {
        return adminAllowed && allowedInApp() && firebase.auth().currentUser?.uid === adminOwner;
    }

    function clearAdmin() {
        adminWatch?.();
        adminWatch = undefined;
        adminOwner = undefined;
        adminGrants = null;
        byId('beginner-admin-tools').hidden = true;
        adminStatus.textContent = '';
    }

    Object.assign(window.StackUpBeginner, {
        loadAdminAccess() {
            clearAdmin();
            if (!adminAllowed || !allowedInApp()) return;
            adminOwner = firebase.auth().currentUser?.uid;
            byId('beginner-admin-tools').hidden = false;
            const owner = adminOwner;
            const watch = store().collection('beginnerAccess').onSnapshot({includeMetadataChanges: true}, snapshot => {
                if (!currentAdmin() || adminOwner !== owner || snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites) return;
                adminGrants = new Set(snapshot.docs.map(doc => doc.id));
                renderAdminMembers();
            }, () => {
                if (!currentAdmin() || adminOwner !== owner) return;
                adminGrants = null;
                adminStatus.textContent = '왕초보 권한 목록을 불러오지 못했어요. Firestore 규칙을 확인해 주세요.';
                renderAdminMembers();
            });
            adminWatch = watch;
        },
        addAdminAccessButton(container, memberUid, name) {
            if (testMode && adminAllowed) {
                const key = testStorageKey('beginner-grants');
                const read = () => new Set(JSON.parse(localStorage.getItem(key) || '[]'));
                const toggle = button('', () => {
                    if (!testMode || !adminAllowed) return;
                    const ids = read();
                    if (ids.has(memberUid)) ids.delete(memberUid);
                    else ids.add(memberUid);
                    localStorage.setItem(key, JSON.stringify([...ids]));
                    renderAdminMembers();
                }, 'study-action beginner-access-button');
                const on = read().has(memberUid);
                toggle.textContent = on ? '왕초보 ✓' : '왕초보 허용';
                toggle.setAttribute('aria-pressed',String(on));
                toggle.setAttribute('aria-label',name+' 왕초보 권한 테스트');
                container.append(toggle);
                return;
            }
            if (!currentAdmin()) {
                if (adminAllowed) {
                    const pending = button('왕초보 …', () => {}, 'study-action beginner-access-button');
                    pending.disabled = true;
                    container.append(pending);
                }
                return;
            }
            const granted = adminGrants?.has(memberUid) === true;
            const access = button(!adminGrants ? '왕초보 …' : granted ? '왕초보 ✓' : '왕초보 허용', async () => {
                if (!currentAdmin() || !adminGrants || accessPending.has(memberUid)) return;
                const owner = adminOwner;
                accessPending.add(memberUid);
                renderAdminMembers();
                const doc = store().collection('beginnerAccess').doc(memberUid);
                const enable = !adminGrants.has(memberUid);
                try {
                    await store().runTransaction(async transaction => {
                        const current = await transaction.get(doc);
                        if (enable && !current.exists) {
                            transaction.set(doc, {grantedAt: firebase.firestore.FieldValue.serverTimestamp()});
                        } else if (!enable && current.exists) transaction.delete(doc);
                    });
                    if (currentAdmin() && adminOwner === owner) {
                        if (enable) adminGrants?.add(memberUid);
                        else adminGrants?.delete(memberUid);
                        adminStatus.textContent = name + (enable ? ' 회원의 왕초보 이용을 허용했어요.' : ' 회원의 왕초보 이용을 해제했어요.');
                    }
                } catch {
                    if (currentAdmin() && adminOwner === owner) adminStatus.textContent = '왕초보 이용 권한을 변경하지 못했어요.';
                } finally {
                    accessPending.delete(memberUid);
                    if (currentAdmin() && adminOwner === owner) renderAdminMembers();
                }
            }, 'study-action beginner-access-button');
            access.disabled = !adminGrants || accessPending.has(memberUid);
            access.setAttribute('aria-pressed', String(granted));
            access.setAttribute('aria-label', name + (granted ? ' 왕초보 허용 해제' : ' 왕초보 허용'));
            container.append(access);
        }
    });

    byId('member-admin')?.addEventListener('close', () => {
        if (!byId('member-admin').open) clearAdmin();
    });

    importInput.addEventListener('change', async () => {
        const file = importInput.files?.[0];
        if (!file || !currentAdmin() || importPending) return;
        const owner = adminOwner;
        importPending = true;
        importInput.disabled = true;
        try {
            if (file.size > 700000) throw new Error('파일은 700KB 이하로 등록해 주세요.');
            let content;
            try { content = JSON.parse(await file.text()); }
            catch { throw new Error('JSON 파일을 읽지 못했어요.'); }
            if (!validContent(content)) throw new Error('스텝·챕터·문장 또는 문장 ID를 확인해 주세요.');
            if (!currentAdmin() || adminOwner !== owner) return;
            const contentRef = store().collection('beginnerContent').doc('step' + content.step);
            await store().runTransaction(async transaction => {
                const existing = (await transaction.get(contentRef)).data();
                const chapters = new Map((existing?.chapters || []).map(chapter => [chapter.id, chapter]));
                for (const chapter of content.chapters) {
                    chapters.set(chapter.id, content.step === 1
                        ? {...chapter, printRevision: Math.max(1, Number(chapter.printRevision) || 0)}
                        : chapter);
                }
                const audio = content.audio ?? existing?.audio;
                const merged = {step: content.step, chapters: [...chapters.values()], ...(audio && {audio})};
                if (!validContent(merged)) throw new Error('이미 등록된 다른 챕터에 같은 문장 ID가 있어요.');
                transaction.set(contentRef, merged);
            });
            if (currentAdmin() && adminOwner === owner) adminStatus.textContent = 'STEP ' + content.step + ' 자료를 등록했어요.';
        } catch (error) {
            if (currentAdmin() && adminOwner === owner) {
                adminStatus.textContent = error.code ? '왕초보 자료를 저장하지 못했어요. Firestore 규칙을 확인해 주세요.' : error.message;
            }
        } finally {
            importPending = false;
            importInput.disabled = false;
            importInput.value = '';
        }
    });

})();

