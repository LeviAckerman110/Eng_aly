import { Finding, ScanRecord, Severity } from '../types';

export const INITIAL_SCANS: ScanRecord[] = [
  {
    id: 'SCN-9041',
    appName: 'PaySwift Wallet',
    packageName: 'com.payswift.android',
    versionName: '2.4.1',
    fileSizeMb: 34.8,
    scannedAt: '2026-12-01 16:20',
    durationSec: 18,
    status: 'Completed',
    riskScore: 86,
    counts: { Critical: 2, High: 3, Medium: 4, Low: 2 },
  },
  {
    id: 'SCN-9040',
    appName: 'MedConnect Clinic',
    packageName: 'org.medconnect.health',
    versionName: '1.9.0',
    fileSizeMb: 27.2,
    scannedAt: '2026-12-01 14:05',
    durationSec: 14,
    status: 'Completed',
    riskScore: 71,
    counts: { Critical: 1, High: 2, Medium: 3, Low: 4 },
  },
  {
    id: 'SCN-9039',
    appName: 'ShopPulse Mart',
    packageName: 'io.shoppulse.store',
    versionName: '4.1.2',
    fileSizeMb: 41.5,
    scannedAt: '2026-11-30 21:48',
    durationSec: 21,
    status: 'Completed',
    riskScore: 44,
    counts: { Critical: 0, High: 1, Medium: 3, Low: 5 },
  },
  {
    id: 'SCN-9038',
    appName: 'RideGo Driver',
    packageName: 'com.ridego.driverapp',
    versionName: '3.0.7',
    fileSizeMb: 52.1,
    scannedAt: '2026-11-30 18:12',
    durationSec: 24,
    status: 'Completed',
    riskScore: 62,
    counts: { Critical: 0, High: 2, Medium: 4, Low: 3 },
  },
];

export const INITIAL_FINDINGS: Finding[] = [
  {
    id: 'FND-101',
    scanId: 'SCN-9041',
    appName: 'PaySwift Wallet',
    packageName: 'com.payswift.android',
    title: 'Hardcoded API Secret & Payment Gateway Token in Source',
    severity: 'Critical',
    cvss: 9.1,
    category: 'Secrets & Credentials',
    owaspMobile: 'M1: Improper Credential Usage',
    cwe: 'CWE-798',
    description:
      'A production payment gateway secret key and signing token were discovered embedded directly inside compiled application classes.',
    impact:
      'Any attacker who decompiles the APK with jadx or apktool can extract the secret token and forge authorized API requests or impersonate client sessions.',
    evidence: {
      file: 'com/payswift/network/ApiClientConfig.java',
      line: 42,
      highlightLine: 44,
      snippet: `public final class ApiClientConfig {
  public static final String BASE_URL = "https://api.payswift.io/v2";
  public static final String GATEWAY_SECRET = "sk_live_99a8c7e6d5f4b3a2_prod_token";
  public static final int TIMEOUT_MS = 15000;
}`,
    },
    remediation:
      'Remove hardcoded secrets from client-side code immediately. Rotate exposed keys on the server and proxy sensitive signing operations through a trusted backend service.',
    secureCode: `public final class ApiClientConfig {
  public static final String BASE_URL = BuildConfig.API_BASE_URL;
  // Sign requests server-side via authenticated session token
  public static final int TIMEOUT_MS = 15000;
}`,
  },
  {
    id: 'FND-102',
    scanId: 'SCN-9041',
    appName: 'PaySwift Wallet',
    packageName: 'com.payswift.android',
    title: 'Exported Deep-Link Activity Without Permission Guard',
    severity: 'Critical',
    cvss: 8.6,
    category: 'Component Security',
    owaspMobile: 'M8: Security Misconfiguration',
    cwe: 'CWE-926',
    description:
      'TransferConfirmActivity is explicitly exported with an intent filter accepting custom scheme URIs without validating caller identity or signature permission.',
    impact:
      'Malicious local applications can craft arbitrary intents to trigger sensitive transfer screens or pre-fill recipient parameters without user consent.',
    evidence: {
      file: 'AndroidManifest.xml',
      line: 68,
      highlightLine: 70,
      snippet: `<activity
    android:name=".ui.TransferConfirmActivity"
    android:exported="true">
    <intent-filter>
        <action android:name="android.intent.action.VIEW" />
        <category android:name="android.intent.category.BROWSABLE" />
        <data android:scheme="payswift" android:host="transfer" />
    </intent-filter>
</activity>`,
    },
    remediation:
      'Set android:exported="false" if internal-only, or enforce strict URI allowlisting, App Links verification, and parameter validation inside the target activity.',
    secureCode: `<activity
    android:name=".ui.TransferConfirmActivity"
    android:exported="false" />`,
  },
  {
    id: 'FND-103',
    scanId: 'SCN-9041',
    appName: 'PaySwift Wallet',
    packageName: 'com.payswift.android',
    title: 'Cleartext HTTP Fallback Permitted in Network Security Config',
    severity: 'High',
    cvss: 7.4,
    category: 'Network & TLS',
    owaspMobile: 'M5: Insecure Communication',
    cwe: 'CWE-319',
    description:
      'Network security policy permits cleartext traffic for staging/legacy endpoints, risking downgrade or interception on untrusted Wi-Fi networks.',
    impact:
      'Attackers on the same network path could intercept or tamper with unencrypted traffic if requests fall back to HTTP.',
    evidence: {
      file: 'res/xml/network_security_config.xml',
      line: 3,
      highlightLine: 4,
      snippet: `<network-security-config>
    <base-config cleartextTrafficPermitted="true">
        <trust-anchors>
            <certificates src="system" />
        </trust-anchors>
    </base-config>
</network-security-config>`,
    },
    remediation:
      'Disable cleartext traffic globally (cleartextTrafficPermitted="false") and enforce TLS 1.2+ across all production and staging endpoints.',
    secureCode: `<network-security-config>
    <base-config cleartextTrafficPermitted="false">
        <trust-anchors>
            <certificates src="system" />
        </trust-anchors>
    </base-config>
</network-security-config>`,
  },
  {
    id: 'FND-104',
    scanId: 'SCN-9040',
    appName: 'MedConnect Clinic',
    packageName: 'org.medconnect.health',
    title: 'Sensitive Patient Notes Written to SharedPreferences in Plaintext',
    severity: 'Critical',
    cvss: 8.2,
    category: 'Data Storage',
    owaspMobile: 'M9: Insecure Data Storage',
    cwe: 'CWE-312',
    description:
      'Consultation summaries and session tokens are persisted using standard SharedPreferences rather than EncryptedSharedPreferences backed by Android Keystore.',
    impact:
      'On rooted devices or physical/ADB backups where backup is enabled, patient notes and tokens could be read in plaintext.',
    evidence: {
      file: 'org/medconnect/storage/SessionCache.java',
      line: 19,
      highlightLine: 21,
      snippet: `SharedPreferences prefs = ctx.getSharedPreferences("clinic_cache", Context.MODE_PRIVATE);
prefs.edit()
     .putString("last_diagnosis_note", noteText)
     .apply();`,
    },
    remediation:
      'Use EncryptedSharedPreferences with an AES256_GCM MasterKey stored in Android Keystore and disable unnecessary full-backup exposure of sensitive caches.',
    secureCode: `MasterKey masterKey = new MasterKey.Builder(ctx)
    .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
    .build();
SharedPreferences securePrefs = EncryptedSharedPreferences.create(
    ctx, "clinic_secure_cache", masterKey,
    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
);`,
  },
  {
    id: 'FND-105',
    scanId: 'SCN-9040',
    appName: 'MedConnect Clinic',
    packageName: 'org.medconnect.health',
    title: 'WebView JavaScript Interface Exposed Without Origin Check',
    severity: 'High',
    cvss: 7.1,
    category: 'WebView Security',
    owaspMobile: 'M4: Insufficient Input/Output Validation',
    cwe: 'CWE-749',
    description:
      'A JavaScript bridge is attached to an embedded WebView loading external lab portal URLs without strict domain verification.',
    impact:
      'If a loaded page is compromised or redirected to an untrusted origin, exposed native methods could be invoked.',
    evidence: {
      file: 'org/medconnect/ui/LabPortalWebActivity.java',
      line: 51,
      highlightLine: 53,
      snippet: `webView.getSettings().setJavaScriptEnabled(true);
webView.addJavascriptInterface(new PatientBridge(this), "AndroidBridge");
webView.loadUrl(portalUrl);`,
    },
    remediation:
      'Restrict bridge access to verified HTTPS origins in shouldOverrideUrlLoading and expose only minimal, non-privileged methods.',
    secureCode: `if ("https://portal.medconnect.org".equals(Uri.parse(portalUrl).getHost())) {
  webView.getSettings().setJavaScriptEnabled(true);
  webView.addJavascriptInterface(new PatientBridge(this), "AndroidBridge");
}`,
  },
  {
    id: 'FND-106',
    scanId: 'SCN-9039',
    appName: 'ShopPulse Mart',
    packageName: 'io.shoppulse.store',
    title: 'Verbose Debug Logging Enabled in Release Build Path',
    severity: 'Medium',
    cvss: 5.3,
    category: 'Logging & Diagnostics',
    owaspMobile: 'M8: Security Misconfiguration',
    cwe: 'CWE-532',
    description:
      'Cart payload and promo code responses are logged via Log.d/Log.v without stripping debug log statements in release builds.',
    impact:
      'Other apps with logcat access on older Android versions or connected debug sessions can observe internal request payloads.',
    evidence: {
      file: 'io/shoppulse/cart/CheckoutPresenter.java',
      line: 88,
      highlightLine: 89,
      snippet: `Log.d("ShopPulseCheckout", "Cart summary payload: " + jsonPayload);
submitOrder(jsonPayload);`,
    },
    remediation:
      'Gate verbose/debug logs behind BuildConfig.DEBUG and configure ProGuard/R8 rules to strip Log.d and Log.v calls in release builds.',
    secureCode: `if (BuildConfig.DEBUG) {
  Log.d("ShopPulseCheckout", "Cart items count: " + items.size());
}
submitOrder(jsonPayload);`,
  },
  {
    id: 'FND-107',
    scanId: 'SCN-9038',
    appName: 'RideGo Driver',
    packageName: 'com.ridego.driverapp',
    title: 'Backup Flag Enabled Without Explicit Exclusion Rules',
    severity: 'Low',
    cvss: 3.7,
    category: 'Data Storage',
    owaspMobile: 'M9: Insecure Data Storage',
    cwe: 'CWE-530',
    description:
      'android:allowBackup is enabled by default without custom backup rules excluding cached trip metadata and preferences.',
    impact:
      'Device backups may retain cached location history or non-critical app preferences across device migrations.',
    evidence: {
      file: 'AndroidManifest.xml',
      line: 12,
      highlightLine: 13,
      snippet: `<application
    android:allowBackup="true"
    android:label="@string/app_name"
    android:theme="@style/AppTheme">`,
    },
    remediation:
      'Define explicit dataExtractionRules / fullBackupContent XML policies to exclude sensitive caches and temporary files.',
    secureCode: `<application
    android:allowBackup="true"
    android:dataExtractionRules="@xml/data_extraction_rules"
    android:fullBackupContent="@xml/backup_rules">`,
  },
];

export function generateSimulatedFindingsForApp(
  scanId: string,
  appName: string,
  packageName: string
): { findings: Finding[]; counts: Record<Severity, number>; riskScore: number } {
  const findings: Finding[] = [
    {
      id: `FND-${Math.floor(200 + Math.random() * 700)}`,
      scanId,
      appName,
      packageName,
      title: 'WebView Mixed Content Mode Set to ALWAYS_ALLOW',
      severity: 'High',
      cvss: 7.5,
      category: 'WebView Security',
      owaspMobile: 'M5: Insecure Communication',
      cwe: 'CWE-311',
      description: `Detected setMixedContentMode(MIXED_CONTENT_ALWAYS_ALLOW) inside ${packageName}, allowing HTTPS pages to load insecure HTTP subresources.`,
      impact:
        'Active network attackers could inject scripts or alter page content loaded over non-HTTPS subresources.',
      evidence: {
        file: `${packageName.replace(/\./g, '/')}/ui/HybridViewActivity.java`,
        line: 34,
        highlightLine: 35,
        snippet: `WebSettings settings = webView.getSettings();
settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
settings.setJavaScriptEnabled(true);`,
      },
      remediation:
        'Use WebSettings.MIXED_CONTENT_NEVER_POLICY in production so all subresources strictly require HTTPS.',
      secureCode: `WebSettings settings = webView.getSettings();
settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_POLICY);
settings.setJavaScriptEnabled(true);`,
    },
    {
      id: `FND-${Math.floor(200 + Math.random() * 700)}`,
      scanId,
      appName,
      packageName,
      title: 'Implicit Intent Used for Internal Broadcast / Component',
      severity: 'Medium',
      cvss: 5.9,
      category: 'Component Security',
      owaspMobile: 'M8: Security Misconfiguration',
      cwe: 'CWE-927',
      description:
        'An implicit intent action was constructed without specifying a target package or explicit component name.',
      impact:
        'Another installed application registering a matching intent filter could intercept the broadcast or intent data.',
      evidence: {
        file: `${packageName.replace(/\./g, '/')}/events/SyncNotifier.java`,
        line: 27,
        highlightLine: 28,
        snippet: `Intent intent = new Intent("ACTION_SYNC_STATE");
intent.putExtra("sync_timestamp", System.currentTimeMillis());
context.sendBroadcast(intent);`,
      },
      remediation:
        'Explicitly set the package name via intent.setPackage(context.getPackageName()) or use a scoped event dispatcher.',
      secureCode: `Intent intent = new Intent("ACTION_SYNC_STATE");
intent.setPackage(context.getPackageName());
intent.putExtra("sync_timestamp", System.currentTimeMillis());
context.sendBroadcast(intent);`,
    },
    {
      id: `FND-${Math.floor(200 + Math.random() * 700)}`,
      scanId,
      appName,
      packageName,
      title: 'Tapjacking Protection (filterTouchesWhenObscured) Missing',
      severity: 'Low',
      cvss: 3.3,
      category: 'UI & Overlay',
      owaspMobile: 'M1: Improper Credential Usage',
      cwe: 'CWE-1021',
      description:
        'Action confirmation buttons do not filter touch events when the window is obscured by an overlay.',
      impact:
        'Overlay windows on vulnerable OS configurations could attempt UI overlay attacks if not mitigated.',
      evidence: {
        file: 'res/layout/activity_confirm.xml',
        line: 14,
        highlightLine: 15,
        snippet: `<Button
    android:id="@+id/btn_confirm_action"
    android:layout_width="match_parent"
    android:layout_height="48dp"
    android:text="Confirm" />`,
      },
      remediation:
        'Enable android:filterTouchesWhenObscured="true" on sensitive action controls.',
      secureCode: `<Button
    android:id="@+id/btn_confirm_action"
    android:layout_width="match_parent"
    android:layout_height="48dp"
    android:filterTouchesWhenObscured="true"
    android:text="Confirm" />`,
    },
  ];

  const counts: Record<Severity, number> = {
    Critical: 0,
    High: 1,
    Medium: 1,
    Low: 1,
  };

  return { findings, counts, riskScore: 64 };
}
