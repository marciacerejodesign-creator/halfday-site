'use client';
import { useEffect } from 'react';

/*
  Design F, "Ledger". The markup is rendered by React once; the calculator,
  receipt, invoice and pricing toggle are driven by the effect below, ported
  from the prototype (ledger.html). Every listener is removed on unmount.
*/
export default function Ledger() {
  useEffect(() => {
    const ac = new AbortController();
    const on = (el, ev, fn) => el && el.addEventListener(ev, fn, { signal: ac.signal });
    const $ = id => document.getElementById(id);
    const DEF = { goal: 90000, costs: 9000, weeks: 6, days: 4, cur: 'USD' };
    const LIM = { goal: [0, 10000000], costs: [0, 10000000], weeks: [0, 12], days: [1, 5] };
    const KEY = 'halfday-inputs';
    const s = { ...DEF };
    try { Object.assign(s, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}

    // the maths, straight from the brief
    const calc = ({ goal, costs, weeks, days }) => {
      const billDays = (52 - weeks) * days, raw = (goal + costs) / billDays;
      return { billDays, raw, day: Math.round(raw), hour: Math.round(raw / 8) };
    };
    const num = v => Number(String(v).replace(/\D/g, '')) || 0;
    const loc = () => (s.cur === 'EUR' ? 'de-DE' : 'en-US');
    const fmt = n => Math.round(n).toLocaleString(loc());
    const fmt2 = n => n.toLocaleString(loc(), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const sym = () => (s.cur === 'EUR' ? '€' : '$');
    const money = n => sym() + fmt(n);
    const clamp = (k, v) => Math.min(LIM[k][1], Math.max(LIM[k][0], v));
    const FX = '=ROUND((B1+B2) / ((52−B3) × B4), 0)';

    const d = new Date(), pad = n => String(n).padStart(2, '0');
    const dstr = `${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' }).toUpperCase()} ${d.getFullYear()}`;
    $('stampdate').textContent = `NO. 0001 · ${dstr}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    $('invdate').textContent = dstr;

    const fill = el => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min)) * 100 + '%');
    const cellText = k => (k === 'goal' || k === 'costs' ? fmt2(s[k]) : String(s[k]));

    let lastDay = '';
    function drawFlap(day) {
      const chars = (sym() + day).split(''), old = lastDay.split('');
      $('flap').innerHTML = chars.map((c, i) => `<span class="${old[i] !== c ? 'flip' : ''}">${c}</span>`).join('');
      $('flap').setAttribute('aria-label', `Day rate ${sym()}${day}`);
      lastDay = chars.join('');
    }
    function drawBarcode(seed) {
      let x = 0, out = '', n = seed % 233280;
      const rnd = () => (n = (n * 9301 + 49297) % 233280) / 233280;
      while (x < 232) {
        const w = 1 + Math.floor(rnd() * 4);
        out += `<rect x="${x}" y="0" width="${w}" height="48" fill="#111"/>`;
        x += w + 1 + Math.floor(rnd() * 3);
      }
      $('barcode').innerHTML = out;
    }

    // invoice quote checker
    let lastVerdict = '';
    function quote(r = calc(s), animate = true) {
      const fee = num($('qfee').value), days = num($('qdays').value), st = $('stamp');
      $('q-rate').textContent = money(r.day);
      if (!fee || !days) {
        st.hidden = true; $('q-per').textContent = '—'; $('q-diff').textContent = '—';
        $('verdict').textContent = 'Fill in a fee and the days to get a stamp.'; lastVerdict = ''; return;
      }
      st.hidden = false;
      const perDay = Math.round(fee / days), gap = r.day - perDay, under = perDay < r.day;
      $('q-per').textContent = money(perDay);
      $('q-difflabel').textContent = under ? 'Short per day' : 'Above your rate per day';
      $('q-diff').textContent = (under ? '−' : '+') + money(Math.abs(gap));
      const label = under ? 'UNDERPAID' : 'FAIR PAY';
      st.textContent = label; st.classList.toggle('ok', !under);
      $('verdict').textContent = under
        ? `Underpaid. This quote is ${money(gap)} a day short of your rate. Push back.`
        : 'Fair pay. This quote clears your rate. Send it.';
      if (animate && label !== lastVerdict) { st.classList.remove('hit'); void st.offsetWidth; st.classList.add('hit'); }
      lastVerdict = label;
    }

    function render() {
      const r = calc(s);
      document.querySelectorAll('.sym').forEach(e => (e.textContent = sym()));
      document.querySelectorAll('.cur button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === s.cur)));
      for (const k of ['goal', 'costs', 'weeks', 'days']) {
        if (document.activeElement !== $(k)) $(k).value = cellText(k);
        const rg = $(k + '-r'); rg.value = s[k]; fill(rg);
      }
      $('b5').textContent = fmt(r.day);
      $('b5note').textContent = `That's ${money(r.hour)} an hour.`;
      if (!document.activeElement?.dataset?.cell) { $('cellname').textContent = 'B5'; $('fx').textContent = FX; }

      $('r-goal').textContent = money(s.goal);
      $('r-costs').textContent = money(s.costs);
      $('r-total').textContent = money(s.goal + s.costs);
      $('r-wk').textContent = `${52 - s.weeks} WKS × ${s.days} DAY${s.days > 1 ? 'S' : ''}`;
      $('r-days').textContent = `${r.billDays} DAYS`;
      $('r-hour').textContent = money(r.hour);
      $('code').textContent = `HALFDAY-${String(r.day).padStart(4, '0')}-${52 - s.weeks}`;
      drawFlap(fmt(r.day));
      drawBarcode(r.day);

      $('l-goal').textContent = sym() + fmt2(s.goal);
      $('l-costs').textContent = '+ ' + sym() + fmt2(s.costs);
      $('l-days').textContent = `÷ ${r.billDays} days`;
      $('l-formula').textContent = `(52 − ${s.weeks}) × ${s.days}`;
      $('l-rate').textContent = sym() + fmt2(r.day);
      $('proj').textContent = money(r.day * 10);
      quote(r, false);
      try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    }

    // spreadsheet cells and sliders
    for (const k of ['goal', 'costs', 'weeks', 'days']) {
      const cell = $(k);
      on($(k + '-r'), 'input', e => { s[k] = +e.target.value; render(); });
      on(cell, 'focus', () => {
        cell.value = String(s[k]);
        $('cellname').textContent = cell.dataset.cell; $('fx').textContent = String(s[k]);
        cell.select();
      });
      on(cell, 'input', () => {
        const v = num(cell.value);
        $('fx').textContent = cell.value;
        if (k === 'goal' || k === 'costs' || (v >= LIM[k][0] && v <= LIM[k][1])) { s[k] = clamp(k, v); render(); }
      });
      on(cell, 'blur', () => { s[k] = clamp(k, num(cell.value) || (k === 'days' ? 1 : 0)); cell.value = cellText(k); render(); });
      on(cell, 'keydown', e => { if (e.key === 'Enter') { e.preventDefault(); cell.blur(); } });
    }
    // currency toggles (here and in the header)
    document.querySelectorAll('.cur').forEach(g => on(g, 'click', e => {
      const b = e.target.closest('button'); if (!b || b.dataset.c === s.cur) return;
      const fee = num($('qfee').value);
      s.cur = b.dataset.c;
      $('qfee').value = fmt(fee);
      render();
    }));
    for (const id of ['qfee', 'qdays']) {
      on($(id), 'input', () => quote());
      on($(id), 'focus', e => e.target.select());
    }
    on($('qfee'), 'blur', () => { $('qfee').value = fmt(num($('qfee').value)); });

    // receipt actions
    const say = t => { $('toast').textContent = t; };
    on($('save'), 'click', () => {
      const r = calc(s);
      try { localStorage.setItem('halfday-saved', JSON.stringify({ ...s, day: r.day })); say(`Saved: ${money(r.day)} a day. Free keeps one rate. Pro keeps one per client.`); }
      catch (e) { say('Could not save in this browser. Your rate is ' + money(r.day) + '.'); }
      const slip = $('slip'); slip.classList.remove('print'); void slip.offsetWidth; slip.classList.add('print');
    });
    on($('share'), 'click', async () => {
      const r = calc(s), t = `My day rate: ${money(r.day)} (${money(r.hour)}/hour). Worked out on Halfday.`;
      try { await navigator.clipboard.writeText(t); say('Copied. Go quote it.'); } catch (e) { say(t); }
    });
    document.querySelectorAll('[data-go]').forEach(a => on(a, 'click', () => setTimeout(() => $('goal').focus({ preventScroll: true }), 450)));

    // pricing
    const setPlan = yearly => {
      $('mo').setAttribute('aria-pressed', String(!yearly)); $('yr').setAttribute('aria-pressed', String(yearly));
      $('pp').innerHTML = yearly ? '$80<small>a year</small>' : '$8<small>a month</small>';
      $('palt').textContent = yearly ? 'or $8 a month' : 'or $80 a year';
      $('twofree').hidden = !yearly;
    };
    on($('mo'), 'click', () => setPlan(false));
    on($('yr'), 'click', () => setPlan(true));
    on($('gopro'), 'click', () => { $('promsg').textContent = 'Pro checkout opens at launch. Your free rate is already saved.'; });

    render();
    return () => ac.abort();
  }, []);

  return (
    <>
      <section className="band hero" id="top" aria-labelledby="hero-title">
        <div className="wrap" style={{ position: 'relative' }}>
          <span className="sticker s52">NOBODY BILLS 52 WEEKS</span>
          <h1 id="hero-title"><span>Stop</span><span>undercharging.</span></h1>
          <p className="sub">The day rate app for freelancers.<br />Work out what to charge in under a minute.</p>
          <p className="cta"><a className="btn" href="#calculator" data-go="">Find my rate</a></p>
        </div>
      </section>

      <section className="band calc-band" id="calculator" aria-labelledby="calc-title">
        <div className="wrap calc">
          <div className="sheet">
            <div className="sheet-title">
              <div><h2 id="calc-title">Your numbers.</h2><small className="file" aria-hidden="true">rates.xls</small></div>
              <div className="cells cur" role="group" aria-label="Currency">
                <button type="button" data-c="USD" aria-pressed="true">$ USD</button>
                <button type="button" data-c="EUR" aria-pressed="false">€ EUR</button>
              </div>
            </div>
            <div className="fbar" aria-hidden="true"><span id="cellname">B5</span><span>fx</span><output id="fx">=ROUND((B1+B2) / ((52−B3) × B4), 0)</output></div>
            <div className="grid">
              <span className="h ch" /><span className="h ch">A</span><span className="h ch">B</span><span className="h ch c">C</span>

              <span className="h rn-s">1</span><label htmlFor="goal">Take home this year</label>
              <span className="v"><input id="goal" inputMode="numeric" data-cell="B1" /></span>
              <span className="c"><input type="range" id="goal-r" min="10000" max="300000" step="1000" aria-label="Take home this year" /></span>

              <span className="h rn-s">2</span><label htmlFor="costs">Business costs</label>
              <span className="v"><input id="costs" inputMode="numeric" data-cell="B2" /></span>
              <span className="c"><input type="range" id="costs-r" min="0" max="60000" step="500" aria-label="Business costs" /></span>

              <span className="h rn-s">3</span><label htmlFor="weeks">Weeks off</label>
              <span className="v"><input id="weeks" inputMode="numeric" data-cell="B3" /></span>
              <span className="c"><input type="range" id="weeks-r" min="0" max="12" step="1" aria-label="Weeks off" /></span>

              <span className="h rn-s">4</span><label htmlFor="days">Days you bill a week</label>
              <span className="v"><input id="days" inputMode="numeric" data-cell="B4" /></span>
              <span className="c"><input type="range" id="days-r" min="1" max="5" step="1" aria-label="Days you bill a week" /></span>

              <span className="h tot rn-s">5</span><strong className="tot">Your day rate</strong>
              <output className="tot v" id="b5" aria-live="polite">538</output>
              <span className="tot c note" id="b5note">That&apos;s $67 an hour.</span>
            </div>
            <div className="tabs"><span className="on">Rate</span><span>Clients <i>PRO</i></span><span>Quotes <i>PRO</i></span><em>No account. Nothing to sign.</em></div>
          </div>

          <div className="printer">
            <div className="slot" aria-hidden="true" />
            <div className="slip" id="slip" aria-live="polite" aria-atomic="true">
              <p className="c brand">HALFDAY</p>
              <p className="c">DAY RATES FOR FREELANCERS</p>
              <p className="c" id="stampdate">NO. 0001</p>
              <p className="rule" aria-hidden="true">****************************************</p>
              <p className="li"><span>TAKE HOME</span><span id="r-goal" /></p>
              <p className="li"><span>BUSINESS COSTS</span><span id="r-costs" /></p>
              <p className="li"><b>TO EARN</b><b id="r-total" /></p>
              <p className="li"><span id="r-wk" /><span id="r-days" /></p>
              <p className="rule" aria-hidden="true">- - - - - - - - - - - - - - - - - - - - - -</p>
              <p><b>YOUR DAY RATE</b></p>
              <div className="flap" id="flap" role="img" aria-label="Day rate" />
              <p className="li"><span>HOURLY (÷8)</span><span className="hl" id="r-hour" /></p>
              <p className="rule" aria-hidden="true">****************************************</p>
              <p className="c">HIGHER THAN YOU THOUGHT? GOOD.<br />NOBODY BILLS 52 WEEKS.</p>
              <svg className="barcode" id="barcode" width="240" height="48" viewBox="0 0 240 48" aria-hidden="true" />
              <p className="c" id="code" style={{ letterSpacing: '.2em', fontSize: 12 }} />
              <p className="c" style={{ fontSize: 12, marginTop: 8 }}>CUSTOMER COPY · KEEP FOR YOUR QUOTES</p>
            </div>
            <span className="sticker s-raise">GIVE<br />YOURSELF<br />A RAISE</span>
            <div className="actions">
              <button className="btn" type="button" id="save">Save this receipt</button>
              <button className="btn ghost" type="button" id="share">Share my rate card</button>
            </div>
            <p className="toast" id="toast" role="status" />
          </div>
        </div>
      </section>

      <section className="band how" id="how" aria-labelledby="how-title">
        <div className="wrap split">
          <div><h2 className="sec-h" id="how-title">How Halfday works</h2><p className="lead">Three lines in a ledger. That&apos;s the whole maths.</p></div>
          <div className="ledger" role="table" aria-label="How your day rate is worked out">
            <div className="lrow th" role="row"><span role="columnheader">LINE</span><span role="columnheader">DESCRIPTION</span><span role="columnheader">AMOUNT</span></div>
            <div className="lrow" role="row"><span className="no" role="cell">01</span><div role="cell"><h3>Take home.</h3><p>What you keep. After the business is paid.</p></div><span className="amt" role="cell" id="l-goal" /></div>
            <div className="lrow" role="row"><span className="no" role="cell">02</span><div role="cell"><h3>Costs.</h3><p>Software. Gear. The accountant. It all counts.</p></div><span className="amt" role="cell" id="l-costs" /></div>
            <div className="lrow dbl" role="row"><span className="no" role="cell">03</span><div role="cell"><h3>Real days.</h3><p>Not 52 weeks. Holidays are real. <span className="mono" id="l-formula" /></p></div><span className="amt" role="cell" id="l-days" /></div>
            <div className="lrow total" role="row"><span className="no" role="cell">=</span><div role="cell"><h3>Your day rate</h3></div><span className="amt" role="cell" id="l-rate" /></div>
          </div>
        </div>
      </section>

      <section className="band quote" id="quote" aria-labelledby="quote-title">
        <div className="wrap split">
          <div><h2 className="sec-h" id="quote-title">Got a quote?<br />Check it.</h2><p className="lead">A 10 day project is at least 10 day rates. Fill in the invoice. We&apos;ll stamp it.</p></div>
          <div className="invoice">
            <div className="inv-top">
              <h3>Invoice</h3>
              <p className="meta"><b>No. Q-0001</b><br />Bill to: your client<br /><span id="invdate" /></p>
            </div>
            <table className="itable">
              <thead><tr><th>Description</th><th className="r">Amount</th></tr></thead>
              <tbody>
                <tr><td><label htmlFor="qfee">Project fee (<span className="sym">$</span>)</label></td><td className="r"><input id="qfee" inputMode="numeric" defaultValue="4,000" /></td></tr>
                <tr><td><label htmlFor="qdays">Days of work</label></td><td className="r"><input id="qdays" inputMode="numeric" defaultValue="10" /></td></tr>
                <tr className="sum"><td>This quote pays per day</td><td className="r" id="q-per" /></tr>
                <tr><td>Your day rate</td><td className="r" id="q-rate" /></tr>
                <tr className="diff"><td id="q-difflabel">Difference per day</td><td className="r" id="q-diff" /></tr>
              </tbody>
            </table>
            <span className="stamp" id="stamp" aria-hidden="true">UNDERPAID</span>
            <p className="verdict" id="verdict" aria-live="polite" />
          </div>
        </div>
      </section>

      <section className="band pricing" id="pricing" aria-labelledby="price-title">
        <div className="wrap">
          <div className="price-top">
            <h2 className="sec-h" id="price-title">Free to use.<br />Pro when you&apos;re busy.</h2>
            <div className="cells toggle" role="group" aria-label="Billing period">
              <button type="button" id="mo" aria-pressed="true">Monthly</button>
              <button type="button" id="yr" aria-pressed="false">Yearly</button>
            </div>
          </div>
          <div className="ptable-wrap">
            <table className="ptable">
              <thead><tr><th>LINE ITEM</th><th>FREE</th><th className="pro">PRO<span className="sticker s-two" id="twofree" hidden>TWO MONTHS FREE</span></th></tr></thead>
              <tbody>
                <tr><td>Price</td><td><span className="big">$0</span><br />Forever.</td><td className="pro"><span className="big" id="pp">$8<small>a month</small></span><br /><span id="palt">or $80 a year</span></td></tr>
                <tr><td>The calculator</td><td className="y">✓</td><td className="pro y">✓</td></tr>
                <tr><td>Saved rates</td><td className="mono">1</td><td className="pro mono">One for every client</td></tr>
                <tr><td>Quotes as PDFs</td><td className="n">—</td><td className="pro y">✓</td></tr>
                <tr><td>Your rate in any currency</td><td className="n">—</td><td className="pro y">✓</td></tr>
              </tbody>
              <tfoot><tr><td /><td><a className="btn ghost" href="#calculator" data-go="">Start free</a></td><td className="pro"><button className="btn pink" type="button" id="gopro">Go Pro</button></td></tr></tfoot>
            </table>
          </div>
          <p className="toast" id="promsg" role="status" style={{ textAlign: 'right' }} />
        </div>
      </section>

      <section className="band faq" id="faq" aria-labelledby="faq-title">
        <div className="wrap split">
          <h2 className="sec-h" id="faq-title">Asked every week.</h2>
          <div>
            <details open><summary>Is this before tax?</summary><p>Your take home is what you keep. Put your tax money in costs.</p></details>
            <details><summary>I charge by project. Now what?</summary><p>Check it against your day rate. A 10 day project is at least 10 day rates. At your rate that&apos;s <b id="proj" />. Or <a href="#quote">stamp a quote</a>.</p></details>
            <details><summary>Do I need an account?</summary><p>No. The calculator works without one.</p></details>
            <details><summary>Can I cancel Pro?</summary><p>Any time. Two clicks. Your rates stay on Free.</p></details>
            <details><summary>Are you my accountant?</summary><p>No. But you should probably call yours.</p></details>
          </div>
        </div>
      </section>
    </>
  );
}
