const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch({
        headless: false,
        args: ['--window-size=1920,1080'],
        defaultViewport: { width: 1920, height: 1080 }
    });

    const menuPage = await browser.newPage();
    await menuPage.goto('file://' + path.resolve(__dirname, 'menu.html'));

    const data = await menuPage.waitForFunction(() => window.__BOT_DATA__, { timeout: 0 });
    const { phone, name: nombre } = await data.jsonValue();
    await menuPage.close();

    const correo = `${nombre.toLowerCase().replace(/[^a-z]/g, '')}${Math.floor(Math.random() * 9000 + 1000)}@gmail.com`;
    const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
    const sleep = (ms) => new Promise(res => setTimeout(res, ms));

    async function dismissCookies(page) {
        const selectors = [
            '#onetrust-accept-btn-handler',
            '#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll',
            '.cky-btn-accept',
            '#iubenda-cs-banner .iubenda-cs-accept-btn',
            '#accept-cookies-faldon',
            '.bt-aceptar',
            '#cookies-bar .bt-aceptar',
            '.acepta_cookies',
            '#didomi-notice-agree-button',
            '.cmplz-btn.cmplz-accept',
            '#moove_gdpr_cookie_info_bar .mgbutton',
            '.cc-accept-all',
            '.cookie-accept',
            '[data-cookiefirst-action="accept"]',
            '.js-cookie-consent-agree',
            '#cookie-accept',
            '.close_cookie',
            '.avada-privacy-bar .fusion-button'
        ];
        try {
            for (const sel of selectors) {
                const btn = await page.$(sel);
                if (btn) { await btn.click().catch(() => {}); await sleep(500); return; }
            }
        } catch (_) {}
    }

    const handlers = [
        {
            name: 'SANTALUCIA_SEGUROS',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://www.santalucia.es/es/segurosmultirramo', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#telefonoLanding', { timeout: 15000 });
                await page.type('#telefonoLanding', phone);
                const checked = await page.$eval('#proteccionDatosLanding', el => el.checked);
                if (!checked) await page.click('#proteccionDatosLanding');
                await page.click('button[type="submit"].o-button--secondary');
                await sleep(3000);
                await page.close();
            }
        },
        {
            name: 'SECURITAS_DIRECT',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://www.securitasdirect.es/', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('input[type="text"]', { timeout: 15000 });
                await page.type('input[type="text"]', phone);
                const form = await page.$('form');
                if (form) await form.evaluate(f => f.submit());
                await sleep(3000);
                await page.close();
            }
        },
        {
            name: 'GENESIS',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://te-llamamos.genesis.es/', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#primaryPhoneInput', { timeout: 15000 });
                const inputs = await page.$$('#primaryPhoneInput');
                for (const input of inputs) await input.type(phone);
                const btn = await page.$('button[type="submit"]');
                if (btn) await btn.click();
                await sleep(3000);
                await page.close();
            }
        },
        {
            name: 'REGAL',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://te-llamamos.regal.es/user-details', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#primaryPhoneInput', { timeout: 15000 });
                const inputs = await page.$$('#primaryPhoneInput');
                for (const input of inputs) await input.type(phone);
                const btn = await page.$('#continueButton');
                if (btn) await btn.evaluate(el => el.click());
                await sleep(3000);
                await page.close();
            }
        },
        {
            name: 'ALUMINIOS',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                page.on('dialog', async dialog => { await dialog.accept(); });
                await page.goto('https://www.aluminiosgarciasanjuan.com/puertas-de-paso-de-pvc.html', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#tfno', { timeout: 15000 });
                await page.type('#tfno', phone);
                await page.click('.botones_mini');
                await sleep(3000);
                await page.close();
            }
        },
        {
            name: 'TARGA_TELEMATICS',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://targatelematics.com/es-es/solicita-una-consulta/', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#field_6ashx', { timeout: 15000 });
                await page.type('#field_6ashx', nombre);
                await page.type('#field_l140s', 'Garcia');
                await page.type('#field_ym3gt', 'Espana');
                await page.type('#field_t0nx8', phone);
                await page.type('#field_4lf1g', correo);
                await page.evaluate(() => {
                    const msg = document.querySelector('#field_5669m');
                    if (msg) { msg.value = 'Solicitud de informacion.'; msg.dispatchEvent(new Event('input', { bubbles: true })); }
                    const p = document.querySelector('#field_privacy-consent2-0');
                    if (p) { p.checked = true; p.dispatchEvent(new Event('change', { bubbles: true })); }
                });
                await page.waitForSelector('.frm_button_submit.frm_final_submit', { timeout: 15000 });
                await page.click('.frm_button_submit.frm_final_submit');
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'LEZARD',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://lezard.es/?page_id=157', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('input[name="your-name"]', { timeout: 15000 });
                await page.type('input[name="your-name"]', nombre);
                await page.type('input[name="your-email"]', correo);
                await page.type('input[name="your-subject"]', 'Solicitud de contacto');
                const msg = await page.$('textarea[name="your-message"]');
                if (msg) await msg.type('Por favor llamadme cuando podais.');
                await page.click('input.wpcf7-form-control.wpcf7-submit');
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'AGROPELAYO',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://www.agropelayo.com/contactamos-contigo', { waitUntil: 'domcontentloaded' });
                await sleep(3000);
                await dismissCookies(page);
                const prefix = '#_com_vass_agropelayo_contact_form_ContactFormPortlet_INSTANCE_91thVkbbaap8_';
                await page.waitForSelector(`${prefix}nombre`, { timeout: 15000 });
                await page.type(`${prefix}nombre`, nombre);
                await page.type(`${prefix}apellidos`, 'Garcia');
                await page.type(`${prefix}email`, correo);
                await page.type(`${prefix}telefono`, phone);
                await page.type(`${prefix}cp`, '28001');
                try { await page.click(`${prefix}cliente-no`); } catch (_) {}
                try { await page.type(`${prefix}consulta`, 'Solicitud de informacion.'); } catch (_) {}
                await page.evaluate((p) => {
                    const cb = document.querySelector(p + 'acepto');
                    if (cb && !cb.checked) { cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); }
                }, prefix);
                await page.evaluate(() => {
                    const btn = document.querySelector('button.ap-form-button[type="submit"]');
                    if (btn) {
                        btn.scrollIntoView();
                        if (typeof sendForm === 'function') sendForm();
                        else btn.click();
                    }
                });
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'DOMOTICFY',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://domoticfy.es/te-llamamos/', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('input[name="your-name"]', { timeout: 15000 });
                await page.type('input[name="your-name"]', nombre);
                await page.type('input[name="your-phone"]', phone);
                await page.evaluate(() => {
                    const cb = document.querySelector('input[name="acceptance-424"]');
                    if (cb && !cb.checked) { cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); }
                });
                await page.click('button[type="submit"]');
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'TS_TELECON',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://www.ts-telecon.es/form/nosotros-te-llamamos', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#edit-submitted-nombre', { timeout: 15000 });
                await page.type('#edit-submitted-nombre', nombre);
                await page.type('#edit-submitted-telefono', phone);
                const radio = await page.$('#edit-submitted-horario-de-contacto-1');
                if (radio) await radio.click();
                await page.click('#edit-submit');
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'DEXTERIOR_SOLUCIONES',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://dexteriorsoluciones.es/te-llamamos/', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('input[name="your-name"]', { timeout: 15000 });
                await page.type('input[name="your-name"]', nombre);
                await page.type('input[name="your-email"]', correo);
                await page.type('input[name="telefonomovil"]', phone);
                await page.type('input[name="ciudad"]', 'Madrid');
                await page.type('input[name="postal"]', '28001');
                await page.evaluate(() => {
                    const cb = document.querySelector('input[name="acceptance-657"]');
                    if (cb && !cb.checked) { cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); }
                });
                const submitBtns = await page.$$('input[type="submit"].wpcf7-submit');
                if (submitBtns.length > 1) await submitBtns[1].click();
                else if (submitBtns[0]) await submitBtns[0].click();
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'AUTOMOTOR',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://www.automotoryventas.com/te-llamamos-gratis/', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('input[name="nombre"]', { timeout: 15000 });
                await page.type('input[name="nombre"]', nombre);
                await page.type('input[name="apellido"]', 'Garcia');
                await page.type('input[name="telefono"]', phone);
                await page.type('input[name="your-email"]', correo);
                const radios = await page.$$('input[name="autorizacion"]');
                if (radios[0]) await radios[0].click();
                await page.evaluate(() => {
                    const btns = document.querySelectorAll('input.wpcf7-submit');
                    for (const b of btns) { if (b.offsetParent !== null) { b.click(); break; } }
                });
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'ECOCARRET',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://www.ecocarret.com/te-llamamos-2/', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#et_pb_contact_name_0', { timeout: 15000 });
                await page.type('#et_pb_contact_name_0', nombre);
                await page.type('#et_pb_contact_phone_0', phone);
                await page.evaluate(() => {
                    const cb = document.querySelector('#et_pb_contact_prestacion-servicio_2_0');
                    if (cb) { cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); }
                });
                const captchaQ = await page.$('.et_pb_contact_captcha_question');
                if (captchaQ) {
                    const qText = await captchaQ.evaluate(el => el.textContent.trim());
                    const parts = qText.match(/(\d+)\s*\+\s*(\d+)/);
                    if (parts) {
                        const answer = String(Number(parts[1]) + Number(parts[2]));
                        await page.type('input[name="et_pb_contact_captcha_0"]', answer);
                    }
                }
                await page.evaluate(() => {
                    const btn = document.querySelector('button[name="et_builder_submit_button"]');
                    if (btn) btn.click();
                });
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'SARENET',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://www.sarenet.es/contactar/te-llamamos.html', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#escribenos-nombre', { timeout: 15000 });
                await page.type('#escribenos-nombre', nombre);
                await page.type('#escribenos-apellido', 'Garcia');
                await page.type('#escribenos-telefono', phone);
                await page.type('#escribenos-email', correo);
                await page.evaluate(() => {
                    const btn = document.querySelector('button[type="submit"], .sarenet-btn-naranja, .btn-enviar');
                    if (btn) btn.click();
                    else { const f = document.querySelector('form'); if (f) f.submit(); }
                });
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'TU_ASESOR_LEGAL',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://tuasesorlegal.es/es/nosotros-te-llamamos', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#edit-nombre', { timeout: 15000 });
                await page.type('#edit-nombre', nombre);
                await page.type('#edit-email', correo);
                await page.type('#edit-telefono', phone);
                await page.type('#edit-explique-brevemente-el-motivo-de-su-llamada', 'Solicitud de informacion general.');
                const cb = await page.$('#edit-proteccion-datos');
                if (cb) {
                    const checked = await page.$eval('#edit-proteccion-datos', el => el.checked);
                    if (!checked) await page.click('#edit-proteccion-datos');
                }
                await page.click('#edit-actions-submit');
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'AB_INGENIEROS',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://abingenieros.es/contacta-con-nosotros-ab-ingenieros-te-llamamos-gratis/', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('#avia_1_1', { timeout: 15000 });
                await page.type('#avia_1_1', nombre);
                await page.type('#avia_2_1', correo);
                await page.type('#avia_3_1', phone);
                await page.type('#avia_4_1', 'Solicitud de informacion.');
                await page.evaluate(() => {
                    const cb = document.querySelector('#avia_5_1');
                    if (cb && !cb.checked) { cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); }
                });
                const mathQ = await page.evaluate(() => {
                    const text = document.querySelector('#avia_6_1')?.closest('.av_one_half, .avia_clearfix, fieldset, form')?.textContent || '';
                    const m = text.match(/(\d+)\s*\+\s*(\d+)\s*=\s*\?/);
                    return m ? String(Number(m[1]) + Number(m[2])) : null;
                });
                if (mathQ) await page.type('#avia_7_1', mathQ);
                await page.evaluate(() => {
                    const btn = document.querySelector('input[type="submit"]');
                    if (btn) btn.click();
                });
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'SUMIPAL',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://www.sumipalmultiservicios.es/le-llamamos-gratis/', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('input[name="your-name"]', { timeout: 15000 });
                await page.type('input[name="your-name"]', nombre);
                await page.type('input[name="text-95"]', phone);
                await page.evaluate(() => {
                    const cb = document.querySelector('input[name="acceptance-804"]');
                    if (cb && !cb.checked) { cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); }
                });
                await page.evaluate(() => {
                    const btn = document.querySelector('input[type="submit"]');
                    if (btn) btn.click();
                });
                await sleep(5000);
                await page.close();
            }
        },
        {
            name: 'MUDANZAS_ONLINE',
            enable: true,
            cb: async () => {
                const page = await browser.newPage();
                await page.setUserAgent(userAgent);
                await page.goto('https://www.mudanzasonline.es/te-llamamos.html', { waitUntil: 'domcontentloaded' });
                await sleep(2000);
                await dismissCookies(page);
                await page.waitForSelector('input[name="nombre"]', { timeout: 15000 });
                await page.type('input[name="nombre"]', nombre);
                await page.type('input[name="telefono"]', phone);
                const radio = await page.$('input[name="horario"]');
                if (radio) await radio.click();
                await page.type('textarea[name="mensaje"]', 'Solicitud de informacion.');
                await page.click('input[name="enviar_formulario"]');
                await sleep(5000);
                await page.close();
            }
        }
    ];

    let ok = 0, fail = 0;
    for (const handler of handlers) {
        if (!handler.enable) continue;
        process.stdout.write(`[*] ${handler.name}...`);
        try {
            await handler.cb();
            console.log(' OK');
            ok++;
        } catch (err) {
            console.log(` FALLO: ${err.message.split('\n')[0]}`);
            fail++;
            const pages = await browser.pages();
            if (pages.length > 1) {
                const last = pages[pages.length - 1];
                if (last.url() !== 'about:blank') await last.close().catch(() => {});
            }
        }
    }

    console.log(`\nResultado: ${ok} OK, ${fail} fallos de ${ok + fail} activos`);
    await browser.close();
    process.exit(0);
})();
