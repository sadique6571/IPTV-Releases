'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const m=JSON.parse(fs.readFileSync('update.json'));
const tag=fs.readFileSync('../delivery/tag','utf8');
assert(m.tag===tag && m.versionCode===Number(tag.split('.').pop()));
assert(m.downloadUrl==='https://github.com/sadique6571/IPTV-Releases/releases/download/'+tag+'/IPTV.apk');
assert(m.digest===crypto.createHash('sha256').update(fs.readFileSync('IPTV.apk')).digest('hex'));
const key=crypto.createPublicKey({format:'der',type:'spki',key:Buffer.concat([Buffer.from('302a300506032b6570032100','hex'),Buffer.from('e4vYoxa3Gj0o35BcN8zco+vfIawjtDfeUiV5gcig/cg=','base64')])});
assert(crypto.verify(null,Buffer.from(['iptv-android-v1',tag,m.versionCode,'IPTV.apk',m.digest].join('\n')),key,fs.readFileSync('update.sig')));
