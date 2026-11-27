#!/usr/bin/env node
/* =========================================================
   CYBER SECURITY MHK — read contact-form messages (admin)
     node server/list-messages.js          → latest 50 messages
     node server/list-messages.js --all    → every message
     node server/list-messages.js --users  → account count only
   Runs on the server's own computer; it is not reachable
   from the website.
   ========================================================= */
'use strict';

const path = require('node:path');
const fs = require('node:fs');
const { DatabaseSync } = require('node:sqlite');

const DATA_DIR = path.resolve(process.env.MHK_DATA_DIR || path.join(__dirname, 'data'));
const file = path.join(DATA_DIR, 'mhk.db');
if (!fs.existsSync(file)) {
  console.log('No database yet — start the server and send a message first.');
  process.exit(0);
}

const db = new DatabaseSync(file, { readOnly: true });
const args = process.argv.slice(2);

if (args.includes('--users')) {
  const { n } = db.prepare('SELECT COUNT(*) AS n FROM users').get();
  console.log(`Accounts: ${n}`);
} else {
  const limit = args.includes('--all') ? -1 : 50;
  const rows = db.prepare('SELECT id, name, email, subject, message, created_at FROM messages ORDER BY id DESC LIMIT ?').all(limit);
  if (!rows.length) console.log('No messages yet.');
  rows.forEach(m => {
    console.log('─'.repeat(60));
    console.log(`#${m.id}  ${new Date(m.created_at).toLocaleString()}`);
    console.log(`From:    ${m.name} <${m.email}>`);
    console.log(`Subject: ${m.subject}`);
    console.log('');
    console.log(m.message);
  });
  if (rows.length) console.log('─'.repeat(60) + `\n${rows.length} message(s)`);
}
db.close();
