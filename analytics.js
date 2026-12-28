// PostHog stays off until someone allows it. The answer is kept in this browser and can be
// changed from the footer of every page. Only the page marked data-track sends analytics.
(() => {
  const KEY = 'upp-analytics';
  const tracks = 'track' in document.currentScript.dataset;
  let started = false;
  let card;
  let opener;

  // Storage can be blocked. Then the answer lasts until the page is closed.
  let answer = null;
  try { answer = localStorage.getItem(KEY); } catch {}
  const remember = value => {
    answer = value;
    try { localStorage.setItem(KEY, value); } catch {}
  };

  // Removes what PostHog stored, including cookies from before the site asked.
  const forget = () => {
    for (const store of ['localStorage', 'sessionStorage']) {
      try {
        Object.keys(window[store]).filter(key => /^(__)?ph_/.test(key)).forEach(key => window[store].removeItem(key));
      } catch {}
    }
    const host = location.hostname;
    document.cookie.split('; ').map(cookie => cookie.split('=')[0]).filter(name => /^(__)?ph_/.test(name)).forEach(name => {
      for (const domain of ['', `; domain=${host}`, `; domain=.${host}`]) document.cookie = `${name}=; max-age=0; path=/${domain}`;
    });
  };

  const start = () => {
    if (started || !tracks) return;
    started = true;
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="gu mu yu bu ku init Vu Gu zu Uu Ku el Wu Yu ju rh oh ah uh hh dh capture getExtension Zu fu gh calculateEventProperties ph register register_once register_for_session unregister unregister_for_session Hu mh getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys onActiveMatchingSurveysChanged renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync wh identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset kh shutdown setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty yh ih createPersonProfile setInternalOrTestUser bh Su xu opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing th debug il Os getPageViewId captureTraceFeedback captureTraceMetric Du".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    posthog.init('phc_B4KFNTNiHNjatoJJ55aXo933hyh8KacBZfQVq5fZZVm3', {
      api_host: 'https://eu.i.posthog.com',
      defaults: '2026-05-30',
      person_profiles: 'identified_only',
      persistence: 'localStorage',
      disable_session_recording: true
    });
  };

  const choose = value => {
    remember(value);
    card.hidden = true;
    if (opener) opener.focus();
    if (value === 'yes') return start();
    if (started) posthog.opt_out_capturing();
    forget();
    // A reload is the only way to unload PostHog once it has run.
    if (started) location.reload();
  };

  const show = () => {
    if (!card) {
      card = document.createElement('section');
      card.className = 'consent';
      card.setAttribute('aria-label', 'Analytics choice');
      card.innerHTML = `
        <h2 tabindex="-1">Can we count your visit?</h2>
        <p>We use PostHog to see which parts of the website people use. It’s off unless you allow it. <a href="/privacy-policy#website-analytics">Read more</a></p>
        <p class="consent-now"></p>
        <div><button class="button" type="button" value="no">No thanks</button><button class="button" type="button" value="yes">Allow</button></div>`;
      card.addEventListener('click', ({ target }) => { if (target.value) choose(target.value); });
      document.body.append(card);
    }
    const now = card.querySelector('.consent-now');
    now.hidden = !answer;
    now.textContent = answer === 'yes' ? 'Right now it’s allowed.' : 'Right now it’s off.';
    card.hidden = false;
  };

  if (answer === 'yes') start(); else forget();
  if (!answer && tracks) show();
  document.querySelectorAll('[data-analytics-choice]').forEach(button => button.addEventListener('click', () => {
    opener = button;
    show();
    card.querySelector('h2').focus();
  }));
})();
