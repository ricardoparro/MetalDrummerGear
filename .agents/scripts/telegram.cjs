// Bot credentials are supplied by the existing hosted jobs. Never log the
// request path, exception text, chat ID, message, or Telegram response.
const https = require('node:https');
const { setTimeout: delay } = require('node:timers/promises');

const transient = new Set([
  'ENETUNREACH', 'EHOSTUNREACH', 'ECONNREFUSED', 'ECONNRESET', 'ETIMEDOUT',
  'EAI_AGAIN', 'ENOTFOUND', 'EADDRNOTAVAIL', 'ERR_SOCKET_CONNECTION_TIMEOUT',
]);

function connect(options, body, request, timeoutMs) {
  return new Promise(resolve => {
    let req, finished = false, started = false;
    const timer = setTimeout(() => {
      fail({ code: 'ETIMEDOUT' });
      req?.destroy();
    }, timeoutMs);
    function finish(result) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve(result);
    }
    function fail(error) {
      const failures = error?.errors?.length ? error.errors : [error];
      const code = failures.every(e => transient.has(e?.code)) ? failures[0].code : 'connection error';
      finish({ retry: !started && transient.has(code),
        reason: started ? 'unconfirmed after sending' : 'before sending (' + code + ')' });
    }
    try {
      req = request(options, response => {
        let chunks = '';
        response.setEncoding('utf8');
        response.on('aborted', fail);
        response.on('error', fail);
        response.on('data', chunk => { chunks += chunk; });
        response.on('end', () => {
          let data;
          try { data = JSON.parse(chunks); } catch { /* No confirmation. */ }
          const code = response.statusCode;
          const ok = code === 200 && data?.ok === true &&
            (options.path.endsWith('/getChat')
              ? Number.isSafeInteger(data.result?.id)
              : Number.isSafeInteger(data.result?.message_id));
          finish({ ok, reason: 'HTTP ' + code + ' without confirmation' });
        });
      });
      req.on('error', fail);
      // Do not hand a POST to the socket before a verified TLS connection.
      // From this point on even a lost reply may mean a delivered message.
      req.once('socket', socket => {
        const send = () => {
          if (finished || started) return;
          if (!socket.authorized) {
            fail();
            req.destroy();
            return;
          }
          started = true;
          try { req.end(body); } catch { fail(); req.destroy(); }
        };
        if (socket.authorized) send();
        else socket.once('secureConnect', send);
      });
    } catch { fail(); }
  });
}

async function telegram(method, fields = {}, {
  env = process.env, request = https.request, sleep = delay, timeoutMs = 15000,
  log = line => process.stderr.write(line + '\n'),
} = {}) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = env;
  if (!token || !chatId) throw new Error('Missing Telegram configuration');
  if (!['getChat','sendMessage'].includes(method)) throw new Error('Unexpected Telegram method');
  const body = JSON.stringify({ ...fields, chat_id: chatId });
  const options = {
    method: 'POST', hostname: 'api.telegram.org', path: '/bot' + token + '/' + method,
    agent: false, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
  };
  // Give slow connections time to establish before switching address family.
  // One new connection is safe only when the first body was never submitted.
  let result = await connect({ ...options, autoSelectFamilyAttemptTimeout: 1500 }, body, request, timeoutMs);
  if (result.retry) {
    log('Telegram failed ' + result.reason + '. Retrying once over IPv4.');
    await sleep(1000);
    result = await connect({ ...options, family: 4 }, body, request, timeoutMs);
  }
  if (!result.ok) throw new Error('Telegram ' + method + ' failed ' + result.reason);
}

async function postToTelegram(text) {
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    if (process.env.GITHUB_ACTIONS === 'true') throw new Error('Missing Telegram configuration');
    process.stderr.write('Telegram skipped locally. No destination configured.\n');
    return false;
  }
  await telegram('sendMessage', { text, parse_mode: 'HTML', disable_web_page_preview: true });
  process.stderr.write('Telegram: sent.\n');
  return true;
}

module.exports = { telegram, postToTelegram };
