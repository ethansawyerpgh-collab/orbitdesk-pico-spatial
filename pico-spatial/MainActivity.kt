package com.sawyerdigital.orbitdesk.spatial

import android.annotation.SuppressLint
import android.os.Bundle
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity

/**
 * Minimal PICO Spatial Native Kotlin Host Shell for OrbitDesk Spatial.
 * Loads the live WebSpatial / WebXR cockpit inside a hardware-accelerated Spatial WebView
 * for PICO Emulator and PICO Space Pro deployment without external native dependencies.
 */
class MainActivity : ComponentActivity() {
    companion object {
        const val COCKPIT_URL = "https://ethansawyerpgh-collab.github.io/orbitdesk-pico-spatial/"
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val spatialWebView = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.mediaPlaybackRequiresUserGesture = false
            settings.cacheMode = WebSettings.LOAD_DEFAULT
            settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            webViewClient = WebViewClient()
            loadUrl(COCKPIT_URL)
        }

        setContentView(spatialWebView)
    }
}
