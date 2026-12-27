// يعدّل AndroidManifest.xml: أذونات + خدمة التشغيل في الخلفية (الصوت يبقى شغالا والشاشة مطفية)
const fs = require("fs");
const path = "android/app/src/main/AndroidManifest.xml";
let s = fs.readFileSync(path, "utf8");

const perms = [
  "android.permission.FOREGROUND_SERVICE",
  "android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK",
  "android.permission.POST_NOTIFICATIONS",
  "android.permission.WAKE_LOCK",
];
let add = "";
for (const p of perms) {
  if (!s.includes(p)) add += `    <uses-permission android:name="${p}" />\n`;
}
if (add) s = s.replace("</manifest>", add + "</manifest>");

const svc = "io.capawesome.capacitorjs.plugins.foregroundservice.AndroidForegroundService";
if (!s.includes(svc)) {
  s = s.replace(
    "</application>",
    `    <service android:name="${svc}" android:foregroundServiceType="mediaPlayback" android:exported="false" />\n    </application>`
  );
}

fs.writeFileSync(path, s);
console.log("AndroidManifest patched");
