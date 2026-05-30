(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`<main class="browser-frame" aria-label="Ondho.ai extension demo">
        <div class="chrome-bar" aria-label="Chrome browser frame">
            <div class="window-controls" aria-hidden="true">
                <span class="dot red"></span>
                <span class="dot yellow"></span>
                <span class="dot green"></span>
            </div>
            <div class="nav-icons">
                <button class="nav-button" id="backButton" type="button" aria-label="Back to article list" disabled>&lt;</button>
                <button class="nav-button" type="button" aria-label="Forward" disabled>&gt;</button>
                <button class="nav-button" id="reloadButton" type="button" aria-label="Reload demo">R</button>
            </div>
            <div class="address-bar">
                <span class="lock" aria-hidden="true">lock</span>
                <span id="urlText">https://www.thedailystar.net</span>
            </div>
            <button class="extension-button" id="extensionButton" type="button" aria-label="Ondho.ai extension">
                O
            </button>
        </div>

        <section class="stage" id="stage">
            <img
                class="site-shot"
                id="siteShot"
                src="Home_many.png"
                alt="The Daily Star politics homepage with ten article cards"
            >
            <div class="preload" aria-hidden="true">
                <img src="n1.png" alt="">
                <img src="n2.png" alt="">
                <img src="n3.png" alt="">
                <img src="n4.png" alt="">
                <img src="n5.png" alt="">
                <img src="n6.png" alt="">
                <img src="n7.png" alt="">
                <img src="n8.png" alt="">
                <img src="n9.png" alt="">
                <img src="n10.png" alt="">
            </div>

            <div id="articleTargets"></div>

            <div class="demo-hint" id="demoHint">
                <span class="hint-dot" aria-hidden="true"></span>
                <span>Click any of the <strong>10 politics articles</strong> to open it and trigger Ondho.ai.</span>
            </div>

            <div class="loading-layer" id="loadingLayer" aria-hidden="true">
                <div class="spinner"></div>
            </div>

            <aside class="popup bias-neutral" id="ondhoPopup" aria-label="Ondho.ai article analysis" aria-live="polite">
                <div class="popup-header">
                    <div class="brand">
                        <div class="brand-mark">O</div>
                        <div class="brand-copy">
                            <div class="brand-name">Ondho.ai</div>
                            <div class="brand-subtitle">News bias detector</div>
                        </div>
                    </div>
                    <button class="close-popup" type="button" id="closePopup" aria-label="Close Ondho.ai popup">x</button>
                </div>

                <div class="popup-body">
                    <div class="source-row">
                        <span id="popupSource">The Daily Star article</span>
                        <span class="whitelist-badge">
                            <span class="status-dot"></span>
                            Whitelisted
                        </span>
                    </div>

                    <div class="verdict">
                        <div class="verdict-icon" id="verdictIcon">=</div>
                        <div>
                            <div class="verdict-title" id="verdictTitle">Neutral</div>
                            <div class="verdict-copy" id="verdictCopy">This article appears not politically biased.</div>
                        </div>
                    </div>

                    <div class="meter">
                        <div class="meter-head">
                            <span>Government bias signal</span>
                            <span id="confidenceText">91% confidence</span>
                        </div>
                        <div class="meter-track" aria-hidden="true">
                            <span class="meter-marker"></span>
                        </div>
                        <div class="meter-labels">
                            <span>Anti-gov</span>
                            <span>Neutral</span>
                            <span>Pro-gov</span>
                        </div>
                    </div>

                    <div class="article-card">
                        <div class="article-title" id="popupArticleTitle">Select an article</div>
                        <div class="article-meta" id="popupArticleMeta">The Daily Star - Politics</div>
                    </div>

                    <div class="signals" id="signalTags" aria-label="Bias indicators">
                        <span class="signal">Factual reporting</span>
                        <span class="signal">No partisan framing</span>
                    </div>

                    <div class="disclaimer">
                        AI-generated analysis for reader awareness. Use it as context, not as a replacement for your own judgment.
                    </div>
                </div>
            </aside>
        </section>
    </main>`;var e=`Home_many.png`,t=`https://www.thedailystar.net/news/bangladesh/politics`,n={"Anti-Gov":{className:`bias-anti`,icon:`!`,copy:`This article appears critical of government actions, officials, or institutions.`,meterPosition:`18%`},Neutral:{className:`bias-neutral`,icon:`=`,copy:`This article appears not politically biased.`,meterPosition:`50%`},"Pro-Gov":{className:`bias-pro`,icon:`+`,copy:`This article appears favorable toward government performance or official framing.`,meterPosition:`82%`}},r=[{id:`n1`,image:`n1.png`,title:`Zia transformed Bangladesh in just 3.5 years: Fakhrul`,source:`UNB, Dhaka - Politics`,bias:`Anti-Gov`,confidence:`84%`,urlSlug:`zia-transformed-bangladesh-just-35-years-fakhrul`,signals:[`Opposition framing`,`Historical comparison`,`Government contrast`],zone:{x:2.6,y:14.5,w:17.8,h:39.6}},{id:`n2`,image:`n2.png`,title:`Govt's 100 days in foreign policy / BNP walks tightrope amid global shocks`,source:`Porimol Palma - Politics`,bias:`Neutral`,confidence:`88%`,urlSlug:`govts-100-days-foreign-policy-bnp-walks-tightrope-amid-global-shocks`,signals:[`Mixed framing`,`Policy analysis`,`Context-heavy reporting`],zone:{x:21.9,y:14.5,w:17.8,h:39.6}},{id:`n3`,image:`n3.png`,title:`Law and order situation now much better: Rizvi`,source:`Star Online Report - Politics`,bias:`Pro-Gov`,confidence:`79%`,urlSlug:`law-and-order-situation-now-much-better-rizvi`,signals:[`Positive governance claim`,`Improvement framing`,`Official reassurance`],zone:{x:41.2,y:14.5,w:17.8,h:39.6}},{id:`n4`,image:`n4.png`,title:`Nasiruddin Patwary alleges police involvement in Jhenaidah attack`,source:`Star Online Report - Politics`,bias:`Anti-Gov`,confidence:`86%`,urlSlug:`nasiruddin-patwary-alleges-police-involvement-jhenaidah-attack`,signals:[`Police criticism`,`Allegation against state actor`,`Accountability framing`],zone:{x:60.6,y:14.5,w:17.8,h:39.6}},{id:`n5`,image:`n5.png`,title:`Asif Mahmud denies role in interim government's 'kitchen cabinet'`,source:`Star Online Report - Politics`,bias:`Neutral`,confidence:`82%`,urlSlug:`asif-mahmud-denies-role-interim-governments-kitchen-cabinet`,signals:[`Denial-focused report`,`Limited evaluative language`,`Claim-response structure`],zone:{x:79.9,y:14.5,w:17.8,h:39.6}},{id:`n6`,image:`n6.png`,title:`BNP struggles to restore organisational momentum after taking office`,source:`Sajjad Hossain - Politics`,bias:`Neutral`,confidence:`80%`,urlSlug:`bnp-struggles-restore-organisational-momentum-after-taking-office`,signals:[`Party performance analysis`,`Internal challenge framing`,`No direct state blame`],zone:{x:2.6,y:59.3,w:17.8,h:38.4}},{id:`n7`,image:`n7.png`,title:`Jamaat slams new Islami Bank chairman appointment`,source:`Star Online Report - Politics`,bias:`Anti-Gov`,confidence:`83%`,urlSlug:`jamaat-slams-new-islami-bank-chairman-appointment`,signals:[`Appointment criticism`,`Opposition source`,`Institutional concern`],zone:{x:21.9,y:59.3,w:17.8,h:38.4}},{id:`n8`,image:`n8.png`,title:`Local polls to be held in phases from Sep-Oct, no plan to deploy army: EC`,source:`Ahmed Deepto - Politics`,bias:`Neutral`,confidence:`91%`,urlSlug:`local-polls-be-held-phases-sep-oct-no-plan-deploy-army-ec`,signals:[`Election logistics`,`Official schedule`,`Low partisan language`],zone:{x:41.2,y:59.3,w:17.8,h:38.4}},{id:`n9`,image:`n9.png`,title:`Judges reading out verdicts written by law minister: Hasnat Abdullah`,source:`Our Correspondent, Jhenaidah - Politics`,bias:`Anti-Gov`,confidence:`89%`,urlSlug:`judges-reading-out-verdicts-written-law-minister-hasnat-abdullah`,signals:[`Judiciary criticism`,`Ministerial influence claim`,`Institutional bias allegation`],zone:{x:60.6,y:59.3,w:17.8,h:38.4}},{id:`n10`,image:`n10.png`,title:`People won't stand graft anymore`,source:`UNB, Dhaka - Politics`,bias:`Anti-Gov`,confidence:`81%`,urlSlug:`people-wont-stand-graft-anymore`,signals:[`Anti-corruption framing`,`Governance criticism`,`Public accountability`],zone:{x:79.9,y:59.3,w:17.8,h:38.4}}],i=document.getElementById(`stage`),a=document.getElementById(`siteShot`),o=document.getElementById(`articleTargets`),s=document.getElementById(`loadingLayer`),c=document.getElementById(`urlText`),l=document.getElementById(`ondhoPopup`),u=document.getElementById(`extensionButton`),d=document.getElementById(`closePopup`),f=document.getElementById(`demoHint`),p=document.getElementById(`backButton`),m=document.getElementById(`reloadButton`),h=document.getElementById(`popupSource`),g=document.getElementById(`verdictIcon`),_=document.getElementById(`verdictTitle`),v=document.getElementById(`verdictCopy`),y=document.getElementById(`confidenceText`),b=document.getElementById(`popupArticleTitle`),x=document.getElementById(`popupArticleMeta`),S=document.getElementById(`signalTags`),C=null,w=null;function T(){o.innerHTML=``,r.forEach(e=>{let t=document.createElement(`button`);t.className=`clickable-zone`,t.type=`button`,t.dataset.articleTarget=e.id,t.setAttribute(`aria-label`,`Open ${e.title}`),t.style.left=`${e.zone.x}%`,t.style.top=`${e.zone.y}%`,t.style.width=`${e.zone.w}%`,t.style.height=`${e.zone.h}%`,t.addEventListener(`click`,()=>D(e.id)),o.appendChild(t)})}function E(e){let t=n[e.bias];l.classList.remove(`bias-anti`,`bias-neutral`,`bias-pro`),l.classList.add(t.className),l.style.setProperty(`--meter-position`,t.meterPosition),h.textContent=`The Daily Star politics article`,g.textContent=t.icon,_.textContent=e.bias,v.textContent=t.copy,y.textContent=`${e.confidence} confidence`,b.textContent=e.title,x.textContent=e.source,S.innerHTML=``,e.signals.forEach(e=>{let t=document.createElement(`span`);t.className=`signal`,t.textContent=e,S.appendChild(t)})}function D(e){let n=r.find(t=>t.id===e);!n||C||(C=n,window.clearTimeout(w),l.classList.remove(`visible`),f.classList.add(`hidden`),a.classList.add(`loading`),s.classList.add(`active`),c.textContent=`${t}/${n.id}/${n.urlSlug}`,p.disabled=!1,w=window.setTimeout(()=>{a.src=n.image,a.alt=`The Daily Star article page: ${n.title}`,i.classList.add(`article-mode`),s.classList.remove(`active`),a.classList.remove(`loading`),u.classList.add(`active`),E(n),window.setTimeout(()=>{l.classList.add(`visible`)},240)},560))}function O(){window.clearTimeout(w),C=null,l.classList.remove(`visible`),i.classList.remove(`article-mode`),s.classList.remove(`active`),a.classList.remove(`loading`),a.src=e,a.alt=`The Daily Star politics homepage with ten article cards`,c.textContent=t,u.classList.remove(`active`),f.classList.remove(`hidden`),p.disabled=!0}function k(){l.classList.remove(`visible`)}T(),c.textContent=t,d.addEventListener(`click`,k),p.addEventListener(`click`,O),m.addEventListener(`click`,O),u.addEventListener(`click`,()=>{C&&l.classList.toggle(`visible`)}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&k()});