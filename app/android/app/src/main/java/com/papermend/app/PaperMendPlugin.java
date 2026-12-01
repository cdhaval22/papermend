package com.papermend.app;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.ParcelFileDescriptor;
import android.print.PageRange;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintDocumentInfo;
import android.print.PrintManager;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;

/** Bridge between the editor page and Android: incoming PDFs, "Save as" and printing. */
@CapacitorPlugin(name = "PaperMend")
public class PaperMendPlugin extends Plugin {

    private static final ArrayList<JSObject> pending = new ArrayList<>();
    private static PaperMendPlugin instance;

    @Override
    public void load() {
        instance = this;
    }

    static void addIncoming(JSObject f) {
        synchronized (pending) {
            pending.add(f);
        }
        PaperMendPlugin p = instance;
        if (p != null) p.notifyListeners("incoming", new JSObject(), true);
    }

    /** PDFs that arrived from other apps and haven't been opened yet. */
    @PluginMethod
    public void takeIncoming(PluginCall call) {
        JSArray a = new JSArray();
        synchronized (pending) {
            for (JSObject o : pending) a.put(o);
            pending.clear();
        }
        JSObject r = new JSObject();
        r.put("files", a);
        call.resolve(r);
    }

    /** Shows Android's "Save as" screen, then copies the prepared file (path) to the chosen place. */
    @PluginMethod
    public void saveAs(PluginCall call) {
        String name = call.getString("name", "document.pdf");
        String mime = call.getString("mime", "application/pdf");
        if (call.getString("path") == null) {
            call.reject("No file to save");
            return;
        }
        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType(mime);
        i.putExtra(Intent.EXTRA_TITLE, name);
        startActivityForResult(call, i, "saveResult");
    }

    @ActivityCallback
    private void saveResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        JSObject r = new JSObject();
        if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null || result.getData().getData() == null) {
            r.put("saved", false);
            call.resolve(r);
            return;
        }
        Uri uri = result.getData().getData();
        File src = new File(call.getString("path"));
        new Thread(() -> {
            try (InputStream in = new FileInputStream(src); OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
                byte[] buf = new byte[65536];
                int n;
                while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                src.delete();
                r.put("saved", true);
                r.put("uri", uri.toString());
                call.resolve(r);
            } catch (Exception e) {
                call.reject("Couldn't save: " + e.getMessage());
            }
        }).start();
    }

    /** Opens Android's print screen for a PDF file. */
    @PluginMethod
    public void print(PluginCall call) {
        String path = call.getString("path");
        String name = call.getString("name", "document.pdf");
        if (path == null) {
            call.reject("No file to print");
            return;
        }
        final File f = new File(path);
        getActivity().runOnUiThread(() -> {
            try {
                PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                pm.print(name, new PdfAdapter(f, name), new PrintAttributes.Builder().build());
                call.resolve();
            } catch (Exception e) {
                call.reject("Couldn't print: " + e.getMessage());
            }
        });
    }

    private static class PdfAdapter extends PrintDocumentAdapter {
        private final File file;
        private final String name;

        PdfAdapter(File file, String name) {
            this.file = file;
            this.name = name;
        }

        @Override
        public void onLayout(PrintAttributes oldA, PrintAttributes newA, CancellationSignal cancel, LayoutResultCallback cb, Bundle extras) {
            if (cancel.isCanceled()) {
                cb.onLayoutCancelled();
                return;
            }
            cb.onLayoutFinished(new PrintDocumentInfo.Builder(name).setContentType(PrintDocumentInfo.CONTENT_TYPE_DOCUMENT).build(), true);
        }

        @Override
        public void onWrite(PageRange[] pages, ParcelFileDescriptor dest, CancellationSignal cancel, WriteResultCallback cb) {
            try (InputStream in = new FileInputStream(file); OutputStream out = new FileOutputStream(dest.getFileDescriptor())) {
                byte[] buf = new byte[65536];
                int n;
                while ((n = in.read(buf)) > 0) {
                    if (cancel.isCanceled()) {
                        cb.onWriteCancelled();
                        return;
                    }
                    out.write(buf, 0, n);
                }
                cb.onWriteFinished(new PageRange[] { PageRange.ALL_PAGES });
            } catch (Exception e) {
                cb.onWriteFailed(e.getMessage());
            }
        }
    }
}
