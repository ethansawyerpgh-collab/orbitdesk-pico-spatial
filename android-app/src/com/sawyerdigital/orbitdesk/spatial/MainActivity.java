package com.sawyerdigital.orbitdesk.spatial;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * Hardware-accelerated Android & PICO OS Spatial WebView host for OrbitDesk Spatial.
 * Loads the live WebSpatial / WebXR cockpit and automatically falls back to the
 * bundled offline copy in assets/ if the emulator has no external internet access.
 */
public class MainActivity extends Activity {
    private static final String LIVE_URL = "https://ethansawyerpgh-collab.github.io/orbitdesk-pico-spatial/";
    private static final String OFFLINE_URL = "file:///android_asset/index.html";
    private WebView webView;
    private boolean fellBackToOffline = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#060B14"));

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (!fellBackToOffline && request.isForMainFrame()) {
                    fellBackToOffline = true;
                    view.loadUrl(OFFLINE_URL);
                }
            }
        });

        setContentView(webView);
        webView.loadUrl(LIVE_URL);
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
