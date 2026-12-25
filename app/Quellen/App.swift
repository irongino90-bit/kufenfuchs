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
