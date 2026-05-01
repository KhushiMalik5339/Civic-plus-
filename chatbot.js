/* ============================================================
   CivicPulse — AI Chatbot Widget  (chatbot.js)
   Self-contained: injects HTML, CSS link, and handles all logic.
   No external API required — keyword-based knowledge engine.
   ============================================================ */

(function () {
    'use strict';

    /* ──────────────────────────────────────────────
       1. KNOWLEDGE BASE
    ────────────────────────────────────────────── */
    const KB = {
        // Site pages
        pages: [
            { name: 'Home', url: 'index.html', emoji: '🏠' },
            { name: 'Blog Articles', url: 'blog.html', emoji: '📰' },
            { name: 'Governance', url: 'governance.html', emoji: '🏛️' },
            { name: 'Student Voice', url: 'student-voice.html', emoji: '🎓' },
            { name: 'Constitution', url: 'constitution.html', emoji: '📜' },
            { name: 'Debate Zone', url: 'debate.html', emoji: '⚖️' },
            { name: 'About', url: 'about.html', emoji: 'ℹ️' },
            { name: 'Contact', url: 'contact.html', emoji: '✉️' },
        ],

        // Blog articles (blog.html)
        articles: [
            {
                title: 'Electoral Reforms India Desperately Needs in 2025',
                url: 'blog.html',
                keywords: ['electoral', 'election', 'reform', 'vote', 'money power', 'voting', 'democracy', 'proportional', 'simultaneous elections'],
                summary: 'Explores five key reforms — simultaneous elections, state funding, proportional representation, stronger Election Commission powers, and digital voting pilots — to strengthen India\'s democracy.',
            },
            {
                title: 'Article 19 & the Battle for Free Speech Online',
                url: 'blog.html',
                keywords: ['article 19', 'free speech', 'freedom of speech', 'censorship', 'social media', 'it rules', 'it rules 2021', 'digital rights', 'takedown', 'fundamental rights'],
                summary: 'Breaks down what Article 19 protects online, analyzes the IT Rules 2021, recent Supreme Court rulings, and what digital rights mean for Indian students.',
            },
            {
                title: 'NEP 2020 — A Student\'s Perspective Two Years In',
                url: 'blog.html',
                keywords: ['nep', 'nep 2020', 'national education policy', 'education', 'multidisciplinary', 'credit transfer', 'abc', 'mother tongue', 'enrolment'],
                summary: 'A student-level view of NEP 2020\'s rollout: multidisciplinary learning, credit transfer, mother-tongue instruction, and what\'s still missing at state level.',
            },
            {
                title: 'Student Union Elections: Democracy in Microcosm',
                url: 'blog.html',
                keywords: ['student union', 'student elections', 'campus elections', 'nsui', 'abvp', 'student politics', 'college election'],
                summary: 'Examines how NSUI vs ABVP and independent slates are changing campus electoral culture — and what it reveals about Gen-Z\'s political future.',
            },
            {
                title: 'Coalition Politics & the Stability Paradox',
                url: 'blog.html',
                keywords: ['coalition', 'coalition politics', 'alliance', 'nda', 'upa', 'india bloc', 'stability', 'v.p. singh', 'multi-party'],
                summary: 'Analyzes India\'s coalition government history and asks whether coalition governments produce better governance than single-party dominance.',
            },
            {
                title: 'Should Voting Age Be Lowered to 16 in India?',
                url: 'blog.html',
                keywords: ['voting age', '16', 'lower voting age', 'gen-z', '61st amendment', 'youth vote', 'franchise'],
                summary: 'Debates whether India should follow Austria, Scotland, and Brazil in granting 16-year-olds the right to vote, given Gen-Z\'s political awareness.',
            },
            {
                title: 'GST at 8 Years: Winners, Losers & Lessons',
                url: 'blog.html',
                keywords: ['gst', 'goods and services tax', 'indirect tax', 'slab', 'msme', 'tax reform', 'one nation one tax', 'compensation'],
                summary: 'Eight years after "One Nation, One Tax", examines who benefited (large corporates, organized retail) and who bore the burden (small traders, informal economy).',
            },
            {
                title: 'UAPA and the Shrinking Space for Dissent',
                url: 'blog.html',
                keywords: ['uapa', 'unlawful activities', 'dissent', 'bhima koregaon', 'nia', 'bail', 'civil liberties', 'article 21', 'personal liberty', 'activist'],
                summary: 'Examines how UAPA has been invoked against activists, journalists, and students — analyzing landmark cases and challenges to Article 21 guarantees.',
            },
            {
                title: 'Model UNs and MUNs: Are They Preparing Real Citizens?',
                url: 'blog.html',
                keywords: ['mun', 'model un', 'model united nations', 'debate', 'civic engagement', 'panchayat', 'rti workshop', 'voter registration'],
                summary: 'Compares MUN culture with grassroots activism — panchayat observation, RTI workshops, voter registration drives — and asks which better trains future democratic citizens.',
            },
        ],

        // Governance & Policy (governance.html)
        policies: [
            {
                name: 'RTI Act (Right to Information)',
                url: 'governance.html',
                keywords: ['rti', 'right to information', 'transparency', 'information commission', 'public authority'],
                summary: 'India\'s most powerful transparency tool — gives every citizen the right to request government information within 30 days. Over 60 million RTI applications have been filed exposing corruption in PDS, MNREGA, and more.',
            },
            {
                name: 'NEP 2020 (National Education Policy)',
                url: 'governance.html',
                keywords: ['nep', 'nep 2020', 'national education policy', '5+3+3+4', 'academic bank', 'abc', 'gross enrolment'],
                summary: 'Restructures Indian education to a 5+3+3+4 framework with multidisciplinary learning, mother-tongue instruction, vocational training, and an Academic Bank of Credits (ABC) for credit portability.',
            },
            {
                name: 'Digital India',
                url: 'governance.html',
                keywords: ['digital india', 'bharatnet', 'digilocker', 'upi', 'umang', 'aadhaar', 'jam', 'digital payment', 'e-governance'],
                summary: 'Three pillars: digital infrastructure, governance on demand, and digital empowerment. UPI now processes over ₹20 lakh crore monthly, making India a global digital payments leader.',
            },
            {
                name: 'MGNREGA',
                url: 'governance.html',
                keywords: ['mgnrega', 'mnrega', 'nrega', 'rural employment', 'employment guarantee', '100 days', 'wage', 'migrant', 'rural'],
                summary: 'World\'s largest public employment scheme — guarantees 100 days of unskilled work per rural household annually. Over 15 crore workers covered; 54% of work done by women.',
            },
            {
                name: 'PM-JAY (Ayushman Bharat)',
                url: 'governance.html',
                keywords: ['pmjay', 'ayushman bharat', 'health insurance', 'healthcare', '5 lakh', 'cashless', 'hospitalisation', 'pm-jay'],
                summary: 'Health insurance of ₹5 lakh per family for the bottom 40% of India (~50 crore beneficiaries). By 2025, over 7.5 crore hospital admissions authorized under the scheme.',
            },
            {
                name: 'GST (Goods and Services Tax)',
                url: 'governance.html',
                keywords: ['gst', 'goods and services tax', 'cgst', 'sgst', 'igst', 'indirect tax', 'slab', 'one nation one tax'],
                summary: 'Unified indirect tax replacing Central and State taxes. Multi-rate slab system (0%, 5%, 12%, 18%, 28%). Monthly collections exceed ₹1.5 lakh crore since 2022.',
            },
        ],

        // Student Voice (student-voice.html)
        voices: [
            {
                title: 'Why I Believe Campus Apathy Is the Real Crisis',
                url: 'student-voice.html',
                keywords: ['apathy', 'student apathy', 'voter turnout', 'participation', 'campus', 'crisis'],
                summary: 'Argues that with only 40% student voter participation, campus apathy is a greater threat to India\'s democracy than political polarization.',
            },
            {
                title: 'The Reservation System Needs Reform, Not Removal',
                url: 'student-voice.html',
                keywords: ['reservation', 'quota', 'obc', 'sc', 'st', 'creamy layer', 'caste', 'affirmative action', 'subcategorisation'],
                summary: 'An OBC student\'s case for data-driven reform: sub-categorisation within SC/ST groups, creamy layer revision, and economic criteria alongside caste-based criteria.',
            },
            {
                title: "India's Climate Commitments vs. Its Coal Reality",
                url: 'student-voice.html',
                keywords: ['climate', 'coal', 'net zero', 'cop29', 'environment', 'renewable', 'energy', 'carbon', 'emissions'],
                summary: 'Examines the tension between India\'s net-zero 2070 pledge and continued coal mine openings, calling for accountability on the renewable transition.',
            },
            {
                title: 'The Uniform Civil Code — Who Really Benefits?',
                url: 'student-voice.html',
                keywords: ['ucc', 'uniform civil code', 'triple talaq', 'gender justice', 'goa', 'personal law', 'muslim', 'hindu', 'christian'],
                summary: 'A law student\'s dispassionate take on the UCC — examining Goa\'s experience, triple talaq, and how any code must address all personal laws equally to be genuinely progressive.',
            },
            {
                title: 'My College Had Zero Mental Health Counsellors',
                url: 'student-voice.html',
                keywords: ['mental health', 'counsellor', 'counselor', 'wellbeing', 'suicide', 'ugc', 'psychiatrist', 'petition'],
                summary: 'A personal account of student-led activism that brought mental health counsellors to an engineering college of 4,000 — and why this is political activism.',
            },
            {
                title: 'Smart Cities Mission — Who Is It Actually Smart For?',
                url: 'student-voice.html',
                keywords: ['smart cities', 'smart city', 'slum', 'surveillance', 'urban', 'inequality', 'pune', 'infrastructure', 'piped water'],
                summary: 'Argues that Smart Cities projects prioritize tech-gloss (cameras, app parking) over the 30% of urban residents in slums without piped water.',
            },
        ],

        // Debate Zone (debate.html)
        debates: [
            {
                title: 'Should India adopt a Presidential form of government?',
                url: 'debate.html',
                keywords: ['presidential', 'parliamentary', 'president', 'executive', 'constitution assembly', 'semi-presidential', 'france', 'prime minister', 'government form'],
                summary: 'Active debate: pros of executive accountability vs. risks of power concentration. Students argue for Parliamentary, Presidential, and French semi-presidential models.',
            },
        ],

        // Constitution page
        constitution: {
            url: 'constitution.html',
            keywords: ['constitution', 'preamble', 'fundamental rights', 'fundamental duties', 'amendment', 'article', 'directive principles', 'dpsp'],
            summary: 'The Constitution page covers the Preamble ("We, the People of India"), all Fundamental Rights (Articles 12–35), Fundamental Duties (Article 51A), DPSP, and key constitutional amendments timeline.',
        },
    };

    /* ──────────────────────────────────────────────
       2. RESPONSE ENGINE
    ────────────────────────────────────────────── */

    const BASE_URL = 'https://blog-articles-rust.vercel.app/';

    function buildLink(url, label) {
        return `<a href="${BASE_URL}${url}" target="_blank">${label}</a>`;
    }

    function tokenize(text) {
        return text.toLowerCase().replace(/[^\w\s]/g, ' ').split(/\s+/).filter(Boolean);
    }

    function score(keywords, tokens) {
        let s = 0;
        for (const kw of keywords) {
            const kwTokens = kw.toLowerCase().split(/\s+/);
            if (kwTokens.every(k => tokens.includes(k))) s += kwTokens.length * 2;
            else if (kwTokens.some(k => tokens.includes(k))) s += 1;
        }
        return s;
    }

    function isHinglish(text) {
        const hinglishWords = ['kya', 'hai', 'koi', 'bata', 'batao', 'mujhe', 'pe', 'ke', 'baare', 'main', 'yaar', 'bhai', 'kuch', 'sab', 'nahi', 'hoga', 'chahiye', 'kaisa', 'kaun', 'kahan', 'isko', 'iske', 'wala', 'wali', 'aur'];
        const tokens = tokenize(text);
        return hinglishWords.some(w => tokens.includes(w));
    }

    function getTime() {
        return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    }

    function getResponse(input) {
        const tokens = tokenize(input);
        const hinglish = isHinglish(input);

        /* ── Greetings ── */
        const greetWords = ['hi', 'hello', 'hey', 'namaste', 'hola', 'sup', 'hy'];
        if (greetWords.some(g => tokens.includes(g))) {
            return {
                text: hinglish
                    ? `Namaste! 🙏 Main CivicPulse ka AI Guide hoon. Aap kis topic ke baare mein padhna chahte ho? Politics, education, ya constitution?`
                    : `Hello! 👋 I'm CivicPulse's AI Blog Guide. I help you discover articles on Indian politics, governance, student voices, and constitutional rights.\n\nWhat topic are you interested in today?`,
                chips: ['Blog Articles', 'Electoral Reforms', 'Constitution', 'Student Voice'],
            };
        }

        /* ── What can you do / help ── */
        const helpWords = ['help', 'what can you do', 'features', 'options', 'guide'];
        if (helpWords.some(h => tokens.includes(h)) || input.toLowerCase().includes('what can you')) {
            return {
                text: `I can help you:\n\n📰 **Find blog articles** on Indian politics & governance\n🏛️ **Understand policies** like GST, RTI, NEP, MGNREGA\n📜 **Explain constitutional rights** (Article 19, 21, etc.)\n⚖️ **Join debates** on hot topics like Presidential vs Parliamentary system\n🎓 **Read student perspectives** on real issues\n\nJust ask me anything — like *"Tell me about GST"* or *"Articles on elections"*!`,
                chips: ['Blog Articles', 'Governance Policies', 'Constitution', 'Debate Zone'],
            };
        }

        /* ── Articles / Blog ── */
        if (['article', 'articles', 'blog', 'read', 'show', 'latest', 'all'].some(w => tokens.includes(w)) && !tokens.includes('19') && !tokens.includes('21')) {
            return {
                text: `Here are all current articles on ${buildLink('blog.html', 'CivicPulse Blog')} 📰:\n\n` +
                    KB.articles.map(a => `• ${a.title}`).join('\n') +
                    `\n\nWhich one interests you? I can tell you more about any of these!`,
                chips: ['Electoral Reforms', 'GST', 'UAPA', 'NEP 2020'],
            };
        }

        /* ── Constitution page ── */
        if (score(KB.constitution.keywords, tokens) >= 2 || tokens.includes('preamble') || tokens.includes('rights') || tokens.includes('duties')) {
            const art = tokens.find(t => /^(19|21|14|15|16|17|32|44|51)$/.test(t));
            if (art) {
                const articleMap = {
                    '19': 'Freedom of speech, expression, assembly, movement & profession',
                    '21': 'Right to Life and Personal Liberty — the most expansive fundamental right',
                    '14': 'Right to Equality before law',
                    '15': 'Prohibition of discrimination on grounds of religion, race, caste, sex, place of birth',
                    '16': 'Equality of opportunity in public employment',
                    '17': 'Abolition of untouchability',
                    '32': 'Right to Constitutional Remedies — the "heart and soul" of the Constitution (Dr. Ambedkar)',
                    '44': 'Directive Principle — Uniform Civil Code',
                    '51': 'Fundamental Duties under Article 51A',
                };
                return {
                    text: `📜 **Article ${art}** — *${articleMap[art] || 'Key constitutional provision'}*\n\nFor a deep-dive into all Fundamental Rights, the Preamble, and the Constitution timeline, visit our ${buildLink('constitution.html', 'Constitution & Rights page')}!`,
                    chips: ['Fundamental Rights', 'Preamble', 'Article 19 & Free Speech'],
                };
            }
            return {
                text: `The ${buildLink('constitution.html', 'Constitution & Rights')} page covers:\n\n📜 The Preamble ("We, the People of India")\n✅ All Fundamental Rights (Articles 12–35)\n🤝 11 Fundamental Duties\n🗓️ Key Constitutional Amendments Timeline\n\nWant me to explain any specific article or right?`,
                chips: ['Article 19', 'Article 21', 'Fundamental Duties', 'Preamble'],
            };
        }

        /* ── Governance / Policy ── */
        const policyMatch = [...KB.policies].sort((a, b) => score(b.keywords, tokens) - score(a.keywords, tokens))[0];
        if (policyMatch && score(policyMatch.keywords, tokens) >= 2) {
            return {
                text: hinglish
                    ? `📊 **${policyMatch.name}** ke baare mein:\n\n${policyMatch.summary}\n\nPoora detail ke liye ${buildLink(policyMatch.url, 'Governance page')} dekho!`
                    : `📊 **${policyMatch.name}**\n\n${policyMatch.summary}\n\nFor a full breakdown, visit our ${buildLink(policyMatch.url, 'Governance & Public Policy page')}!`,
                chips: ['RTI Act', 'Digital India', 'MGNREGA', 'PM-JAY'],
            };
        }

        /* ── Blog article match ── */
        const rankedArticles = [...KB.articles].sort((a, b) => score(b.keywords, tokens) - score(a.keywords, tokens));
        if (rankedArticles[0] && score(rankedArticles[0].keywords, tokens) >= 2) {
            const best = rankedArticles[0];
            const related = rankedArticles.slice(1, 3).filter(a => score(a.keywords, tokens) >= 1);
            let reply = hinglish
                ? `📰 Tumhare liye relevant article mili:\n\n**${best.title}**\n${best.summary}\n\n${buildLink(best.url, '→ Blog pe padho')}`
                : `📰 You might find this article helpful:\n\n**${best.title}**\n${best.summary}\n\n${buildLink(best.url, '→ Read on Blog')}`;
            if (related.length) {
                reply += `\n\n**Related:** ${related.map(a => `*${a.title}*`).join(' | ')}`;
            }
            return { text: reply, chips: [] };
        }

        /* ── Student Voice ── */
        const voiceMatch = [...KB.voices].sort((a, b) => score(b.keywords, tokens) - score(a.keywords, tokens))[0];
        if (voiceMatch && score(voiceMatch.keywords, tokens) >= 2) {
            return {
                text: `🎓 **Student Perspective:**\n\n*${voiceMatch.title}*\n${voiceMatch.summary}\n\n${buildLink(voiceMatch.url, '→ Read on Student Voice')}`,
                chips: ['Campus Apathy', 'Reservation Reform', 'UCC', 'Smart Cities'],
            };
        }

        /* ── Debate Zone ── */
        const debateMatch = [...KB.debates].sort((a, b) => score(b.keywords, tokens) - score(a.keywords, tokens))[0];
        if (debateMatch && score(debateMatch.keywords, tokens) >= 1) {
            return {
                text: `⚖️ **Debate Zone:**\n\n*${debateMatch.title}*\n${debateMatch.summary}\n\n${buildLink(debateMatch.url, '→ Join the Debate')}`,
                chips: ['Presidential System', 'Parliamentary System'],
            };
        }

        /* ── Page navigation ── */
        const navWords = { governance: 'governance.html', 'student voice': 'student-voice.html', debate: 'debate.html', about: 'about.html', contact: 'contact.html', home: 'index.html', blog: 'blog.html', constitution: 'constitution.html' };
        for (const [kw, url] of Object.entries(navWords)) {
            if (input.toLowerCase().includes(kw)) {
                const page = KB.pages.find(p => p.url === url);
                return {
                    text: `Sure! Head over to the ${buildLink(url, `${page?.emoji || ''} ${page?.name || kw}`)} page for more content on that topic.`,
                    chips: [],
                };
            }
        }

        /* ── Quick-reply chips for popular topics ── */
        const chipTopics = {
            'electoral reforms': 'electoral',
            'gst': 'gst',
            'uapa': 'uapa',
            'nep 2020': 'nep',
            'mun': 'mun',
            'rti': 'rti',
        };
        for (const [chip, kw] of Object.entries(chipTopics)) {
            if (input.toLowerCase().includes(chip) || tokens.includes(kw)) {
                const found = [...KB.articles, ...KB.policies].find(item => score(item.keywords || [], [kw]) > 0);
                if (found) {
                    return {
                        text: `Here's what we have on **${chip.toUpperCase()}**: ${found.summary}\n\n${buildLink(found.url, '→ Read More')}`,
                        chips: [],
                    };
                }
            }
        }

        /* ── What topics are there ── */
        if (['topics', 'topic', 'categories', 'what', 'about'].some(w => tokens.includes(w))) {
            return {
                text: `CivicPulse covers these major topics:\n\n🗳️ Electoral politics & reforms\n📚 Education policy (NEP 2020)\n⚖️ Constitutional rights (Article 19, 21)\n💰 Taxation (GST) & economic policy\n🌿 Climate & environment\n🏙️ Urban governance & Smart Cities\n👩‍⚖️ Civil liberties & UAPA\n🤝 Student union & campus democracy\n\nWhich topic would you like to explore?`,
                chips: ['Electoral Reforms', 'Constitution', 'Governance Policies', 'Student Voice'],
            };
        }

        /* ── Contact / submit article ── */
        if (['contact', 'submit', 'write', 'contribute', 'publish', 'partner'].some(w => tokens.includes(w))) {
            return {
                text: `Want to contribute to CivicPulse? We'd love to hear from you! ✍️\n\nVisit our ${buildLink('contact.html', 'Contact page')} to submit an article, share your student voice, join a debate, or partner with us.`,
                chips: [],
            };
        }

        /* ── Fallback ── */
        return {
            text: hinglish
                ? `Hmm, yeh topic abhi hamare blog pe covered nahi hai. Par main aapko suggest karunga ki aap ${buildLink('blog.html', 'Blog Articles')} ya ${buildLink('governance.html', 'Governance')} page check karo! 😊`
                : `I mainly help with topics covered on CivicPulse — politics, governance, constitutional rights, and student issues. I couldn't find an exact match, but I recommend exploring our ${buildLink('blog.html', 'Blog Articles')} or ${buildLink('governance.html', 'Governance')} pages!\n\nWhat topic are you interested in? 😊`,
            chips: ['Blog Articles', 'Governance Policies', 'Constitution', 'Debate Zone'],
        };
    }

    /* ──────────────────────────────────────────────
       3. INJECT WIDGET HTML
    ────────────────────────────────────────────── */
    function injectWidget() {
        // Load CSS
        if (!document.querySelector('link[href*="chatbot.css"]')) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'chatbot.css';
            document.head.appendChild(link);
        }

        const html = `
    <!-- CivicPulse Chatbot Widget -->
    <div id="cp-chat-panel" role="dialog" aria-label="CivicPulse Chat Assistant" aria-modal="true">
      <div id="cp-chat-header">
        <div class="cp-avatar">🗳️</div>
        <div class="cp-header-info">
          <h3>CivicPulse Guide</h3>
          <span><span class="cp-online-dot"></span> Online — Ask me anything!</span>
        </div>
        <button id="cp-close-btn" aria-label="Close chat">✕</button>
      </div>
      <div id="cp-messages" role="log" aria-live="polite"></div>
      <div id="cp-typing" aria-hidden="true">
        <span class="cp-dot"></span><span class="cp-dot"></span><span class="cp-dot"></span>
      </div>
      <div id="cp-input-row">
        <input id="cp-input" type="text" placeholder="Ask about articles, policies…" autocomplete="off" maxlength="200" />
        <button id="cp-send-btn" aria-label="Send message">➤</button>
      </div>
    </div>
    <button id="cp-chat-toggle" aria-label="Open CivicPulse Chat">
      <span class="cp-toggle-icon">🗳️</span>
      <span id="cp-unread-badge">1</span>
    </button>`;

        const wrapper = document.createElement('div');
        wrapper.innerHTML = html;
        while (wrapper.firstChild) document.body.appendChild(wrapper.firstChild);
    }

    /* ──────────────────────────────────────────────
       4. WIDGET CONTROLLER
    ────────────────────────────────────────────── */
    function initWidget() {
        const panel = document.getElementById('cp-chat-panel');
        const toggle = document.getElementById('cp-chat-toggle');
        const closeBtn = document.getElementById('cp-close-btn');
        const input = document.getElementById('cp-input');
        const sendBtn = document.getElementById('cp-send-btn');
        const messages = document.getElementById('cp-messages');
        const typing = document.getElementById('cp-typing');
        const badge = document.getElementById('cp-unread-badge');

        let isOpen = false;

        function openPanel() {
            isOpen = true;
            panel.classList.add('open');
            toggle.querySelector('.cp-toggle-icon').textContent = '✕';
            badge.classList.add('hidden');
            input.focus();
        }

        function closePanel() {
            isOpen = false;
            panel.classList.remove('open');
            toggle.querySelector('.cp-toggle-icon').textContent = '🗳️';
        }

        toggle.addEventListener('click', () => isOpen ? closePanel() : openPanel());
        closeBtn.addEventListener('click', closePanel);

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (isOpen && !panel.contains(e.target) && e.target !== toggle && !toggle.contains(e.target)) {
                closePanel();
            }
        });

        function addMessage(role, text, chips = []) {
            const msgEl = document.createElement('div');
            msgEl.className = `cp-msg ${role}`;

            const bubble = document.createElement('div');
            bubble.className = 'cp-bubble';
            // Support bold text with **...**
            bubble.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');

            const ts = document.createElement('div');
            ts.className = 'cp-timestamp';
            ts.textContent = getTime();

            msgEl.appendChild(bubble);
            msgEl.appendChild(ts);

            if (chips.length && role === 'bot') {
                const chipRow = document.createElement('div');
                chipRow.className = 'cp-chips';
                chips.forEach(c => {
                    const chip = document.createElement('button');
                    chip.className = 'cp-chip';
                    chip.textContent = c;
                    chip.addEventListener('click', () => {
                        chipRow.remove();
                        handleUserMessage(c);
                    });
                    chipRow.appendChild(chip);
                });
                msgEl.appendChild(chipRow);
            }

            messages.appendChild(msgEl);
            messages.scrollTop = messages.scrollHeight;
        }

        function showTyping() { typing.classList.add('visible'); messages.scrollTop = messages.scrollHeight; }
        function hideTyping() { typing.classList.remove('visible'); }

        function handleUserMessage(text) {
            text = text.trim();
            if (!text) return;
            addMessage('user', text);
            input.value = '';

            showTyping();
            const delay = 600 + Math.random() * 500;

            setTimeout(() => {
                hideTyping();
                const res = getResponse(text);
                addMessage('bot', res.text, res.chips || []);
            }, delay);
        }

        sendBtn.addEventListener('click', () => handleUserMessage(input.value));
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') handleUserMessage(input.value);
        });

        // Welcome message
        setTimeout(() => {
            addMessage('bot',
                `👋 Hi! I'm your **CivicPulse Blog Guide**.\n\nI can help you find articles, understand government policies, explore constitutional rights, and much more!\n\nWhat would you like to read about today?`,
                ['Blog Articles', 'Governance Policies', 'Constitution & Rights', 'Debate Zone']
            );
        }, 400);
    }

    /* ──────────────────────────────────────────────
       5. BOOT
    ────────────────────────────────────────────── */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { injectWidget(); initWidget(); });
    } else {
        injectWidget();
        initWidget();
    }

})();
