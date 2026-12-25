import AVFoundation
import SwiftUI
import UniformTypeIdentifiers
import WebKit

/// Both apps share this file. Each target bundles one game folder, and the app plays whichever it finds.
@main
struct GameApp: App {
    init() {
        // Play even when the iPad is in silent mode. The game has its own Music and Sounds buttons.
        try? AVAudioSession.sharedInstance().setCategory(.playback)
    }

    var body: some Scene {
        WindowGroup {
            GameView()
                .ignoresSafeArea()
                .statusBarHidden()
                .persistentSystemOverlays(.hidden)
                .defersSystemGestures(on: .all) // a stray edge swipe on a bumpy road won't leave the game
        }
    }
}

struct GameView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(BundledFiles(), forURLScheme: BundledFiles.scheme)
        config.mediaTypesRequiringUserActionForPlayback = []
        config.allowsInlineMediaPlayback = true

        let view = WKWebView(frame: .zero, configuration: config)
        view.navigationDelegate = context.coordinator
        view.scrollView.isScrollEnabled = false
        view.scrollView.bounces = false
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.allowsLinkPreview = false
        view.isOpaque = false
        view.backgroundColor = .black
        view.load(URLRequest(url: BundledFiles.home))
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate {
        /// Only the bundled game may load: no web pages, no network.
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            decisionHandler(action.request.url?.scheme == BundledFiles.scheme ? .allow : .cancel)
        }

        /// iPadOS can drop the page while the app is in the background. The game saves every turn, so just reopen it.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            webView.load(URLRequest(url: BundledFiles.home))
        }
    }
}

/// Serves the game from inside the app as game://app/…  A custom scheme (rather than file://)
/// lets the page load its MP3s for gapless looping and keep its saved game.
final class BundledFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "game"
    static let home = URL(string: "game://app/index.html")!

    private let root: URL? = ["yummy-lunchbox", "whispering-toy-museum"]
        .map { Bundle.main.bundleURL.appendingPathComponent($0, isDirectory: true) }
        .first { FileManager.default.fileExists(atPath: $0.appendingPathComponent("index.html").path) }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, let root,
              !url.pathComponents.contains(".."),
              let data = try? Data(contentsOf: root.appendingPathComponent(url.path)) else {
            task.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        let type = UTType(filenameExtension: url.pathExtension)?.preferredMIMEType ?? "application/octet-stream"
        let headers = [
            "Content-Type": type.hasPrefix("text/") ? "\(type); charset=utf-8" : type,
            "Content-Length": String(data.count),
        ]
        task.didReceive(HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers)!)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}
