// Kantenfuchs als App: zeigt das Spiel in einem festen Querformat, das nie umkippt, auch nicht auf dem Fernseher.
// Geladen wird die neuste Fassung aus dem Netz. Ohne Netz läuft die mitgelieferte Fassung.
import UIKit
import WebKit
import AVFoundation

let NETZ = URL(string: "https://irongino90-bit.github.io/kufenfuchs/kantenfuchs91/")!
let LOKAL = URL(string: "spiel://localhost/index.html")!

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    func application(_ a: UIApplication, didFinishLaunchingWithOptions o: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        a.isIdleTimerDisabled = true
        try? AVAudioSession.sharedInstance().setCategory(.playAndRecord, mode: .default, options: [.defaultToSpeaker, .allowBluetoothA2DP, .allowAirPlay, .mixWithOthers])
        let w = UIWindow(frame: UIScreen.main.bounds)
        w.rootViewController = Spiel()
        w.makeKeyAndVisible()
        window = w
        return true
    }
    func application(_ a: UIApplication, supportedInterfaceOrientationsFor w: UIWindow?) -> UIInterfaceOrientationMask { .landscapeRight }
}

/// Liefert die mitgelieferten Dateien unter spiel://localhost/… aus
final class Dateien: NSObject, WKURLSchemeHandler {
    let art = ["html": "text/html", "js": "text/javascript", "png": "image/png", "glb": "model/gltf-binary", "webmanifest": "application/manifest+json"]
    func webView(_ v: WKWebView, start t: WKURLSchemeTask) {
        let u = t.request.url!, wurzel = Bundle.main.resourceURL!.appendingPathComponent("spiel").standardizedFileURL
        let f = wurzel.appendingPathComponent(u.path == "/" ? "index.html" : u.path).standardizedFileURL
        guard f.path.hasPrefix(wurzel.path + "/"), let d = try? Data(contentsOf: f) else {
            t.didReceive(HTTPURLResponse(url: u, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: nil)!); t.didFinish(); return
        }
        t.didReceive(HTTPURLResponse(url: u, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": art[f.pathExtension] ?? "application/octet-stream", "Content-Length": String(d.count)])!)
        t.didReceive(d); t.didFinish()
    }
    func webView(_ v: WKWebView, stop t: WKURLSchemeTask) {}
}

final class Spiel: UIViewController, WKNavigationDelegate, WKUIDelegate {
    var web: WKWebView!
    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .landscapeRight }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.07, green: 0.15, blue: 0.23, alpha: 1)
        let c = WKWebViewConfiguration()
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.setURLSchemeHandler(Dateien(), forURLScheme: "spiel")
        c.userContentController.addUserScript(WKUserScript(source: "window.APP=1", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        web = WKWebView(frame: view.bounds, configuration: c)
        #if DEBUG
        if ProcessInfo.processInfo.arguments.contains("-probe") { probe() }
        #endif
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = false
        web.backgroundColor = view.backgroundColor
        web.scrollView.isScrollEnabled = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        view.addSubview(web)
        if ProcessInfo.processInfo.arguments.contains("-lokal") { web.load(URLRequest(url: LOKAL)) }
        else { web.load(URLRequest(url: NETZ, cachePolicy: .reloadRevalidatingCacheData, timeoutInterval: 6)) }
    }
    // Breite der Kamera-Insel ans Spiel melden, damit dort nichts Wichtiges steht
    private func rand() { let r = Int(view.safeAreaInsets.left); web?.evaluateJavaScript("window.RANDL=\(r);document.documentElement.style.setProperty('--rl','\(r)px')") }
    override func viewSafeAreaInsetsDidChange() { super.viewSafeAreaInsetsDidChange(); rand() }
    func webView(_ v: WKWebView, didFinish n: WKNavigation!) { rand() }
    #if DEBUG
    // Nur im Test: fährt auf der Aare los und schreibt den Zustand ins Protokoll
    private func probe() {
        for t in [60.0, 110.0, 200.0] {
            DispatchQueue.main.asyncAfter(deadline: .now() + t) {
                if t == 60 { self.web.evaluateJavaScript("weltStart('aare');start(3,700);0") }
                self.web.evaluateJavaScript("JSON.stringify([location.href,STAND,vAngle(),natPortrait(),innerWidth,innerHeight,$('root').style.transform,window.R3&&R3.ok,mode,S&&(S.d|0),isSecureContext,!!navigator.mediaDevices,typeof DeviceMotionEvent.requestPermission,!!window.speechSynthesis,window.RANDL])") { r, e in
                    try? "\(t): \(r ?? "-") \(e.map { "\($0)" } ?? "")\n".appendLine()
                }
            }
        }
    }
    #endif
    // Kein Netz oder Seite nicht erreichbar: mitgelieferte Fassung starten
    func webView(_ v: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { if v.url?.scheme != "spiel" { v.load(URLRequest(url: LOKAL)) } }
    func webView(_ v: WKWebView, decidePolicyFor r: WKNavigationResponse, decisionHandler d: @escaping (WKNavigationResponsePolicy) -> Void) {
        if r.isForMainFrame, let h = r.response as? HTTPURLResponse, h.statusCode >= 400, h.url?.scheme == "https" { d(.cancel); v.load(URLRequest(url: LOKAL)); return }
        d(.allow)
    }
    // Nur das Spiel selber darf in der App geöffnet werden
    func webView(_ v: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler d: @escaping (WKNavigationActionPolicy) -> Void) {
        let u = a.request.url; d(u?.host == NETZ.host || u?.scheme == "spiel" || u?.scheme == "about" ? .allow : .cancel)
    }
    func webViewWebContentProcessDidTerminate(_ v: WKWebView) { v.reload() }
    private func eigen(_ o: WKSecurityOrigin) -> Bool { o.host == NETZ.host || o.protocol == "spiel" }
    func webView(_ v: WKWebView, requestMediaCapturePermissionFor o: WKSecurityOrigin, initiatedByFrame f: WKFrameInfo, type t: WKMediaCaptureType, decisionHandler d: @escaping (WKPermissionDecision) -> Void) { d(eigen(o) && t == .microphone ? .grant : .deny) }
    func webView(_ v: WKWebView, requestDeviceOrientationAndMotionPermissionFor o: WKSecurityOrigin, initiatedByFrame f: WKFrameInfo, decisionHandler d: @escaping (WKPermissionDecision) -> Void) { d(eigen(o) ? .grant : .deny) }
}

#if DEBUG
extension String {
    func appendLine() throws {
        let f = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("probe.txt")
        let alt = (try? String(contentsOf: f, encoding: .utf8)) ?? ""
        try (alt + self).write(to: f, atomically: true, encoding: .utf8)
    }
}
#endif
