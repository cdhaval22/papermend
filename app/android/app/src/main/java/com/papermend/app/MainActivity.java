package com.papermend.app;

import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Bundle;
import android.provider.OpenableColumns;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.JSObject;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;

/**
 * Hosts the PaperMend editor (a web page) and hands it PDFs opened from other apps:
 * "Open with" (ACTION_VIEW) and "Share" (ACTION_SEND / ACTION_SEND_MULTIPLE).
 * Each PDF is copied into the app's cache, then the page is told where to find it.
 */
public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PaperMendPlugin.class);
        super.onCreate(savedInstanceState);
        handleIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleIntent(intent);
    }

    private void handleIntent(Intent intent) {
        if (intent == null) return;
        final ArrayList<Uri> uris = new ArrayList<>();
        String action = intent.getAction();
        if (Intent.ACTION_VIEW.equals(action) && intent.getData() != null) {
            uris.add(intent.getData());
        } else if (Intent.ACTION_SEND.equals(action)) {
            Uri u = intent.getParcelableExtra(Intent.EXTRA_STREAM);
            if (u != null) uris.add(u);
        } else if (Intent.ACTION_SEND_MULTIPLE.equals(action)) {
            ArrayList<Uri> list = intent.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
            if (list != null) uris.addAll(list);
        }
        if (uris.isEmpty()) return;
        // the intent is consumed: don't open the same files again after a rotation
        intent.setAction(Intent.ACTION_MAIN);
        new Thread(() -> {
            File dir = new File(getCacheDir(), "incoming");
            dir.mkdirs();
            for (Uri uri : uris) {
                try {
                    String name = displayName(uri);
                    File out = new File(dir, System.currentTimeMillis() + "-" + name.replaceAll("[^A-Za-z0-9._ -]", "_"));
                    try (InputStream in = getContentResolver().openInputStream(uri); OutputStream os = new FileOutputStream(out)) {
                        byte[] buf = new byte[65536];
                        int n;
                        while ((n = in.read(buf)) > 0) os.write(buf, 0, n);
                    }
                    JSObject f = new JSObject();
                    f.put("path", out.getAbsolutePath());
                    f.put("name", name);
                    String type = null;
                    try { type = getContentResolver().getType(uri); } catch (Exception ignored) {}
                    if (type != null) f.put("mime", type);
                    PaperMendPlugin.addIncoming(f);
                } catch (Exception e) {
                    JSObject f = new JSObject();
                    f.put("error", "Couldn't open that file: " + e.getMessage());
                    PaperMendPlugin.addIncoming(f);
                }
            }
        }).start();
    }

    private String displayName(Uri uri) {
        String name = null;
        if ("content".equals(uri.getScheme())) {
            try (Cursor c = getContentResolver().query(uri, new String[] { OpenableColumns.DISPLAY_NAME }, null, null, null)) {
                if (c != null && c.moveToFirst()) name = c.getString(0);
            } catch (Exception ignored) {}
        }
        if (name == null) name = uri.getLastPathSegment();
        String type = null;
        try { type = getContentResolver().getType(uri); } catch (Exception ignored) {}
        boolean image = type != null && type.startsWith("image/");
        if (name == null || name.isEmpty()) name = image ? "picture" : "document.pdf";
        // keep pictures' own extension; anything else is opened as a PDF
        if (image) {
            if (!name.matches("(?i).*\\.(jpe?g|png|gif|webp|bmp|heic|heif|avif)$")) name = name + "." + type.substring(6).replace("jpeg", "jpg");
        } else if (!name.toLowerCase().endsWith(".pdf")) name = name + ".pdf";
        return name;
    }
}
