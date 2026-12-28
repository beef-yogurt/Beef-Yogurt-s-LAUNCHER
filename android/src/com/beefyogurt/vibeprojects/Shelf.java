package com.beefyogurt.vibeprojects;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.util.ArrayList;

/** Opens the live shelf and the projects on it. Nothing of them is stored in here, so everyone always has the newest version. */
public class Shelf extends Activity {
  static final String PAGES = "beef-yogurt.github.io", ROOT = "/Beef-Yogurt-s-LAUNCHER/", HOME = "https://" + PAGES + ROOT, COVER = "break-cover-production.up.railway.app";
  WebView web; long back = -9999; ValueCallback<Uri[]> picking; PermissionRequest asking;

  static boolean ours(Uri u) { return u != null && "https".equals(u.getScheme()) && (COVER.equals(u.getHost()) || PAGES.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith(ROOT)); }
  boolean playing() { String u = web.getUrl(); return u != null && (u.startsWith("https://" + COVER) || u.startsWith(HOME + "play/")); }

  @SuppressWarnings("deprecation") @Override protected void onCreate(Bundle b) {
    super.onCreate(b); getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    web = new WebView(this); web.setBackgroundColor(0xFF16042E); web.setOverScrollMode(View.OVER_SCROLL_NEVER); setContentView(web);
    WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100); s.setUseWideViewPort(true); s.setUserAgentString(s.getUserAgentString() + " VibeProjects/1");
    web.addJavascriptInterface(new Bridge(), "BCAPP");
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> done, FileChooserParams p) {
        if (picking != null) picking.onReceiveValue(null); picking = done;
        try { startActivityForResult(p.createIntent(), 1); } catch (ActivityNotFoundException e) { picking = null; return false; } return true;
      }
      @Override public void onPermissionRequest(PermissionRequest r) { runOnUiThread(() -> allow(r)); }
    });
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (ours(r.getUrl())) return false;
        if (r.isForMainFrame() && "https".equals(r.getUrl().getScheme())) try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException e) { /* no browser */ }
        return true;
      }
      @Override public void doUpdateVisitedHistory(WebView v, String u, boolean again) { fit(); }
      @Override public void onPageFinished(WebView v, String u) { fit(); v.evaluateJavascript("if(window.BCAPP&&!navigator.share)navigator.share=function(d){BCAPP.share([d.text,d.url].filter(Boolean).join('\\n'));return Promise.resolve()}", null); }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame()) offline(); }
      @Override public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse e) { if (r.isForMainFrame()) offline(); }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
    });
    web.loadUrl(HOME);
  }

  void offline() {
    web.post(() -> web.loadDataWithBaseURL(null, "<meta name=viewport content='width=device-width'><style>body{margin:0;height:100vh;display:grid;place-content:center;justify-items:center;gap:18px;padding:0 24px;box-sizing:border-box;background:#c3c3c3;color:#000;font:18px sans-serif;text-align:center}a{background:#c3c3c3;color:#000;font-weight:700;text-decoration:none;padding:14px 26px;border:3px solid;border-color:#fff #555 #555 #fff}</style><div>The shelf could not be reached. Check your internet connection.</div><a href='" + HOME + "'>Try again</a>", "text/html", "utf-8", null));
  }

  /** a project gets the whole screen, and Break Cover lies on its side */
  @SuppressWarnings("deprecation") void fit() {
    String u = web.getUrl(); boolean p = playing(), cover = u != null && u.startsWith("https://" + COVER);
    setRequestedOrientation(cover ? ActivityInfo.SCREEN_ORIENTATION_USER_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
    getWindow().getDecorView().setSystemUiVisibility(p ? View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION : 0);
  }

  /** camera and microphone, only when one of our own pages asks and the person agrees */
  void allow(PermissionRequest r) {
    if (!ours(r.getOrigin().buildUpon().path(ROOT).build())) { r.deny(); return; } ArrayList<String> need = new ArrayList<>();
    for (String w : r.getResources()) { String q = PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(w) ? Manifest.permission.CAMERA : PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(w) ? Manifest.permission.RECORD_AUDIO : null; if (q == null) { r.deny(); return; } if (checkSelfPermission(q) != PackageManager.PERMISSION_GRANTED) need.add(q); }
    if (need.isEmpty()) r.grant(r.getResources()); else { asking = r; requestPermissions(need.toArray(new String[0]), 2); }
  }
  @Override public void onRequestPermissionsResult(int c, String[] p, int[] g) { PermissionRequest r = asking; asking = null; if (r == null) return; boolean ok = g.length > 0; for (int x : g) ok &= x == PackageManager.PERMISSION_GRANTED; if (ok) r.grant(r.getResources()); else r.deny(); }
  @Override protected void onActivityResult(int c, int ok, Intent i) { if (c != 1 || picking == null) return; picking.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(ok, i)); picking = null; }

  /** the page may open the share menu for a room code */
  class Bridge { @JavascriptInterface public void share(final String t) { if (t != null && t.length() < 500) runOnUiThread(() -> startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), null))); } }

  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) fit(); }
  @Override protected void onPause() { web.onPause(); super.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

  /** Back is Escape. Twice in a row goes from a project to the shelf, and from the shelf out. */
  @SuppressWarnings("deprecation") @Override public void onBackPressed() {
    long n = SystemClock.uptimeMillis(); boolean p = playing(); if (n - back < 2000) { back = -9999; if (p) web.loadUrl(HOME); else finish(); return; } back = n;
    web.evaluateJavascript("['keydown','keyup'].forEach(function(t){(document.activeElement||document.body).dispatchEvent(new KeyboardEvent(t,{key:'Escape',code:'Escape',bubbles:true,cancelable:true}))})", null);
    Toast.makeText(this, p ? "Press back again for the shelf" : "Press back again to leave", Toast.LENGTH_SHORT).show();
  }
}
